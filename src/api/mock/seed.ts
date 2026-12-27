import type {
  Admin,
  Category,
  Shop,
  Supplier,
  SupplierStatus,
} from '../../types/api';

/** Every mock account signs in with this password. Mock data only. */
export const MOCK_PASSWORD = 'password123';
/** The reset code the mock "sends" by email. */
export const MOCK_OTP = '123456';

const CITIES = ['حلب', 'دمشق', 'حمص', 'حماة', 'اللاذقية', 'طرطوس'];
const PEOPLE = ['عمر حداد', 'لينا صالح', 'مازن الخوري', 'ريم سليمان', 'طارق العبدالله', 'نادية يوسف'];
const NAMES = ['النور', 'الفرات', 'الساحل', 'الأمل', 'الشرق', 'الوفاء', 'الزاوية', 'النجمة', 'الخير', 'الشهباء'];

export function mockId(kind: number, n: number): string {
  return `00000000-0000-4000-8${kind}00-${String(n).padStart(12, '0')}`;
}

/** Higher n is older, so lists are already newest first. */
function daysAgo(n: number): string {
  return new Date(Date.UTC(2026, 11, 23, 9, 30) - n * 86_400_000).toISOString();
}

function account(kind: number, n: number) {
  return {
    id: mockId(kind, n),
    email: `${kind === 1 ? 'supplier' : 'shop'}${n}@example.com`,
    phone: `+9639${String(44_000_000 + kind * 100_000 + n)}`,
    address: CITIES[n % CITIES.length],
    createdAt: daysAgo(n),
  };
}

function seedSuppliers(): Supplier[] {
  // Enough pending and active rows for a second page at limit 20.
  const groups: [SupplierStatus, number][] = [
    ['PENDING', 25],
    ['ACTIVE', 23],
    ['SUSPENDED', 4],
    ['REJECTED', 4],
  ];
  const statuses = groups.flatMap(([status, count]) => Array<SupplierStatus>(count).fill(status));

  return statuses.map((status, n) => ({
    ...account(1, n),
    companyName: `شركة ${NAMES[n % NAMES.length]} للتوريد ${n + 1}`,
    contactName: PEOPLE[n % PEOPLE.length],
    status,
    // Some pending rows cannot be approved yet.
    emailVerified: !(status === 'PENDING' && n % 4 === 1),
  }));
}

function seedShops(): Shop[] {
  return Array.from({ length: 48 }, (_, n) => ({
    ...account(2, n),
    shopName: `متجر ${NAMES[n % NAMES.length]} ${n + 1}`,
    ownerName: PEOPLE[n % PEOPLE.length],
    status: n % 6 === 2 ? 'SUSPENDED' : 'ACTIVE',
    emailVerified: n % 7 !== 1,
  }));
}

function seedAdmins(): Admin[] {
  const fixed: Pick<Admin, 'name' | 'email' | 'role' | 'status'>[] = [
    { name: 'سارة علي', email: 'sara@example.com', role: 'SUPERADMIN', status: 'ACTIVE' },
    { name: 'عمر حداد', email: 'omar@example.com', role: 'ADMIN', status: 'ACTIVE' },
    { name: 'رامي ديب', email: 'rami@example.com', role: 'ADMIN', status: 'SUSPENDED' },
  ];
  const others = Array.from({ length: 20 }, (_, n) => ({
    name: `${PEOPLE[n % PEOPLE.length]} ${n + 1}`,
    email: `admin${n + 1}@example.com`,
    role: 'ADMIN' as const,
    status: 'ACTIVE' as const,
  }));
  return [...fixed, ...others].map((admin, n) => ({ ...admin, id: mockId(3, n), createdAt: daysAgo(n) }));
}

function seedCategories(): Category[] {
  const tree: [string, string[]][] = [
    ['المشروبات', ['العصائر', 'المياه المعدنية', 'مشروبات الطاقة']],
    ['المواد الغذائية', ['الأرز والحبوب', 'الزيوت']],
    ['الألبان والأجبان', ['الحليب', 'الأجبان']],
    ['القرطاسية', []],
  ];
  const rows: Category[] = [];
  const add = (name: string, parentId: string | null) => {
    const n = rows.length;
    const id = mockId(4, n);
    rows.push({ id, name, slug: `category-${n + 1}`, parentId, isActive: name !== 'مشروبات الطاقة', createdAt: daysAgo(n) });
    return id;
  };
  for (const [root, children] of tree) {
    const rootId = add(root, null);
    for (const child of children) add(child, rootId);
  }
  return rows;
}

export function createSeed() {
  const admins = seedAdmins();
  return {
    admins,
    passwords: new Map(admins.map((admin) => [admin.id, MOCK_PASSWORD])),
    suppliers: seedSuppliers(),
    shops: seedShops(),
    categories: seedCategories(),
  };
}
