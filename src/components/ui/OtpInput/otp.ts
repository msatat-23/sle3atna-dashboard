/**
 * Keeps only ASCII digits (and converts Arabic-Indic digits ٠-٩ to 0-9).
 */
export function normalizeOtpDigits(raw: string, maxLength?: number): string {
  const converted = raw.replace(/[٠-٩]/g, (ch) => String(ch.charCodeAt(0) - 0x0660));
  const digitsOnly = converted.replace(/\D/g, '');
  return typeof maxLength === 'number' ? digitsOnly.slice(0, maxLength) : digitsOnly;
}

/** Splits an OTP value into slots. A space marks an empty slot. */
export function toOtpSlots(value: string, length: number): string[] {
  return Array.from({ length }, (_, idx) => (value[idx] ?? '').trim());
}

/** Joins slots back without shifting digits; trailing empty slots are dropped. */
export function joinOtpSlots(slots: readonly string[]): string {
  return slots.map((slot) => slot || ' ').join('').trimEnd();
}

/**
 * Applies a pasted string starting at startIndex in an OTP array.
 */
export function applyOtpPaste(
  currentValue: string,
  startIndex: number,
  pastedText: string,
  length: number,
): { value: string; nextFocusIndex: number } {
  const digits = normalizeOtpDigits(pastedText);
  const chars = toOtpSlots(currentValue, length);

  if (digits.length === 0) {
    return { value: joinOtpSlots(chars), nextFocusIndex: Math.min(startIndex, length - 1) };
  }

  let cursor = Math.max(0, Math.min(startIndex, length - 1));
  for (let i = 0; i < digits.length && cursor < length; i += 1) {
    chars[cursor] = digits[i];
    cursor += 1;
  }

  const nextFocusIndex = Math.min(cursor, length - 1);
  return { value: joinOtpSlots(chars), nextFocusIndex };
}
