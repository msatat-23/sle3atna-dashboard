/** A failed request. status 0 means the server could not be reached. */
export class ApiError extends Error {
  readonly status: number;
  /** Server messages, mostly English. Validation errors (400) have several. */
  readonly details: readonly string[];

  constructor(status: number, message: string | string[] = 'Request failed') {
    const details = Array.isArray(message) ? message : [message];
    super(details.join(', '));
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

const MESSAGES: Record<number, string> = {
  0: 'تعذّر الاتصال بالخادم. تحقق من الشبكة وحاول مجددًا.',
  400: 'البيانات المدخلة غير صالحة.',
  401: 'انتهت الجلسة أو بيانات الدخول غير صحيحة.',
  403: 'لا تملك صلاحية لتنفيذ هذا الإجراء.',
  404: 'السجل المطلوب غير موجود.',
  409: 'لا يمكن تنفيذ الإجراء بسبب تعارض مع الحالة الحالية.',
  429: 'محاولات كثيرة. يرجى الانتظار ثم المحاولة مجددًا.',
};

/** Arabic text for any thrown value, chosen by status code. */
export function getErrorMessage(error: unknown): string {
  const known = error instanceof ApiError ? MESSAGES[error.status] : undefined;
  return known ?? 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.';
}
