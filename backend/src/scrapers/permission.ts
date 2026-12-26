// Leave denied sources untouched until the institution permits automation or
// a manual review clears the hold. Preserve the last attempt and its error.
export function needsPermission(lastError: string | null): boolean {
  return /\bHTTP 403\b/i.test(lastError ?? "");
}
