import type { Admin, Category, MessageResponse } from '../../types/api';
import type { ApiClient } from '../client';
import { checkEmail, checkLength, createRateLimiter, fail, onlyKeys, paginate } from './rules';
import { createSeed, MOCK_OTP } from './seed';

export interface MockOptions {
  /** Simulated network latency. */
  delayMs?: number;
  now?: () => number;
  /** Keeps the fake session across reloads, like the real cookie does. */
  storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
}

const SESSION_KEY = 'sel3atna-mock-session';
const MINUTE = 60_000;

function memoryStorage(): NonNullable<MockOptions['storage']> {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => void map.set(key, value),
    removeItem: (key) => void map.delete(key),
  };
}

function defaultStorage() {
  try {
    return globalThis.sessionStorage ?? memoryStorage();
  } catch {
    return memoryStorage();
  }
}

const done = (message: string): MessageResponse => ({ message });

function find<R extends { id: string }>(rows: R[], id: string, what: string): R {
  return rows.find((row) => row.id === id) ?? fail(404, `${what} not found`);
}

/** Changes a record's status, or answers 409 when the current one does not allow it. */
function move<S extends string>(row: { status: S }, from: readonly S[], to: S): void {
  if (!from.includes(row.status)) fail(409, 'Not allowed in the current status');
  row.status = to;
}

export function createMockApi(options: MockOptions = {}): ApiClient {
  const { delayMs = 400, now = Date.now, storage = defaultStorage() } = options;
  const db = createSeed();
  const limit = createRateLimiter(now);
  const codes = new Map<string, { sentAt: number; attempts: number }>();

  /** Adds latency and the general limit, and returns copies like a real response. */
  async function respond<R>(work: () => R): Promise<R> {
    if (delayMs > 0) await new Promise((resolve) => setTimeout(resolve, delayMs));
    limit('general', 100, MINUTE);
    return structuredClone(work());
  }

  const byEmail = (email: string) =>
    db.admins.find((admin) => admin.email.toLowerCase() === email.toLowerCase());

  function session(): Admin {
    const id = storage.getItem(SESSION_KEY);
    const admin = db.admins.find((row) => row.id === id) ?? fail(401, 'Unauthorized');
    if (admin.status !== 'ACTIVE') fail(403, 'Account is not active');
    return admin;
  }

  const asAdmin = <R>(work: () => R) => respond(() => (session(), work()));

  const asSuperAdmin = <R>(work: () => R) =>
    respond(() => {
      if (session().role !== 'SUPERADMIN') fail(403, 'Role not allowed');
      return work();
    });

  const identity = ({ id, name, email, role }: Admin) => ({ id, name, email, role });

  function list<R extends { status: string }>(rows: R[], query: { status?: string; page?: number; limit?: number }, statuses: readonly string[]) {
    onlyKeys(query, ['status', 'page', 'limit']);
    const { status } = query;
    if (status !== undefined && !statuses.includes(status)) fail(400, 'Invalid status');
    return paginate(status ? rows.filter((row) => row.status === status) : rows, query);
  }

  function changeAdmin(id: string, from: Admin['status'], to: Admin['status']) {
    const admin = find(db.admins, id, 'Admin');
    if (admin.role === 'SUPERADMIN') fail(403, 'Cannot change a super admin');
    move(admin, [from], to);
  }

  function checkName(name: string, ownId?: string) {
    checkLength(name, 1, 100, 'name');
    if (db.categories.some((row) => row.id !== ownId && row.name === name)) {
      fail(409, 'Name already exists');
    }
  }

  return {
    auth: {
      login: (body) =>
        respond(() => {
          limit('login', 10, 15 * MINUTE);
          onlyKeys(body, ['email', 'password']);
          checkEmail(body.email);
          if (body.password.length < 6) fail(400, 'password must be at least 6 characters');

          const admin = byEmail(body.email);
          if (!admin || db.passwords.get(admin.id) !== body.password) {
            fail(401, 'Invalid credentials');
          }
          if (admin.status !== 'ACTIVE') fail(403, 'Account is not active');
          storage.setItem(SESSION_KEY, admin.id);
          return identity(admin);
        }),
      me: () =>
        respond(() => {
          const admin = session();
          return { ...identity(admin), status: admin.status };
        }),
      logout: () =>
        respond(() => {
          storage.removeItem(SESSION_KEY);
          return { ok: true };
        }),
      forgotPassword: (body) =>
        respond(() => {
          limit('forgot', 5, 15 * MINUTE);
          onlyKeys(body, ['email']);
          checkEmail(body.email);

          const key = body.email.toLowerCase();
          const last = codes.get(key);
          if (byEmail(key) && (!last || now() - last.sentAt >= MINUTE)) {
            codes.set(key, { sentAt: now(), attempts: 0 });
          }
          // Same answer whether or not the email exists.
          return done('إذا كان البريد مسجّلًا فسيصلك رمز التحقق.');
        }),
      resetPassword: (body) =>
        respond(() => {
          limit('reset', 5, 15 * MINUTE);
          onlyKeys(body, ['email', 'otp', 'newPassword']);
          checkEmail(body.email);
          if (!/^\d{6}$/.test(body.otp)) fail(400, 'otp must be 6 digits');
          checkLength(body.newPassword, 8, 72, 'newPassword');

          const key = body.email.toLowerCase();
          const admin = byEmail(key);
          const code = codes.get(key);
          const usable = code && code.attempts < 5 && now() - code.sentAt <= 10 * MINUTE;
          if (usable) code.attempts += 1;
          if (!admin || !usable || body.otp !== MOCK_OTP) fail(400, 'Invalid or expired code');

          codes.delete(key);
          db.passwords.set(admin.id, body.newPassword);
          if (storage.getItem(SESSION_KEY) === admin.id) storage.removeItem(SESSION_KEY);
          return done('تم تغيير كلمة المرور.');
        }),
    },

    suppliers: {
      list: (query = {}) =>
        asAdmin(() => list(db.suppliers, query, ['PENDING', 'ACTIVE', 'SUSPENDED', 'REJECTED'])),
      approve: (id) =>
        asAdmin(() => {
          const supplier = find(db.suppliers, id, 'Supplier');
          if (!supplier.emailVerified) fail(409, 'Email not verified');
          move(supplier, ['PENDING', 'SUSPENDED', 'REJECTED'], 'ACTIVE');
          return done('تم اعتماد المورد.');
        }),
      reject: (id) =>
        asAdmin(() => {
          move(find(db.suppliers, id, 'Supplier'), ['PENDING'], 'REJECTED');
          return done('تم رفض المورد.');
        }),
      suspend: (id) =>
        asAdmin(() => {
          move(find(db.suppliers, id, 'Supplier'), ['ACTIVE'], 'SUSPENDED');
          return done('تم إيقاف المورد.');
        }),
    },

    shops: {
      list: (query = {}) => asAdmin(() => list(db.shops, query, ['ACTIVE', 'SUSPENDED'])),
      suspend: (id) =>
        asAdmin(() => {
          move(find(db.shops, id, 'Shop'), ['ACTIVE'], 'SUSPENDED');
          return done('تم إيقاف المتجر.');
        }),
      activate: (id) =>
        asAdmin(() => {
          move(find(db.shops, id, 'Shop'), ['SUSPENDED'], 'ACTIVE');
          return done('تم تفعيل المتجر.');
        }),
    },

    categories: {
      list: () =>
        asAdmin(() =>
          db.categories
            .filter((row) => row.parentId === null)
            .map((root) => ({
              ...root,
              children: db.categories.filter((row) => row.parentId === root.id),
            })),
        ),
      create: (body) =>
        asAdmin(() => {
          onlyKeys(body, ['name', 'parentId']);
          const { name, parentId = null } = body;
          if (parentId !== null && find(db.categories, parentId, 'Parent category').parentId !== null) {
            fail(400, 'Parent must be a root category');
          }
          checkName(name);

          const n = db.categories.length;
          const category: Category = {
            id: crypto.randomUUID(),
            name,
            slug: `category-${n + 1}`,
            parentId,
            isActive: true,
            createdAt: new Date(now()).toISOString(),
          };
          db.categories.push(category);
          return category;
        }),
      update: (id, body) =>
        asAdmin(() => {
          onlyKeys(body, ['name', 'isActive']);
          const category = find(db.categories, id, 'Category');
          if (body.name !== undefined) checkName(body.name, id);
          return Object.assign(category, body);
        }),
    },

    admins: {
      list: (query = {}) =>
        asSuperAdmin(() => {
          onlyKeys(query, ['page', 'limit']);
          return paginate(db.admins, query);
        }),
      create: (body) =>
        asSuperAdmin(() => {
          onlyKeys(body, ['name', 'email', 'password']);
          checkLength(body.name, 1, 100, 'name');
          checkEmail(body.email);
          checkLength(body.password, 8, 72, 'password');
          if (byEmail(body.email)) fail(409, 'Email already registered');

          const admin: Admin = {
            id: crypto.randomUUID(),
            name: body.name,
            email: body.email,
            role: 'ADMIN',
            status: 'ACTIVE',
            createdAt: new Date(now()).toISOString(),
          };
          db.admins.unshift(admin);
          db.passwords.set(admin.id, body.password);
          return { ...identity(admin), status: admin.status };
        }),
      suspend: (id) =>
        asSuperAdmin(() => {
          changeAdmin(id, 'ACTIVE', 'SUSPENDED');
          return done('تم إيقاف المشرف.');
        }),
      activate: (id) =>
        asSuperAdmin(() => {
          changeAdmin(id, 'SUSPENDED', 'ACTIVE');
          return done('تم تفعيل المشرف.');
        }),
    },
  };
}
