/**
 * Build a wa.me link for a UAE phone number formatted like "052 386 5965".
 * Strips spaces and the leading "0", prefixes the +971 country code, and
 * optionally appends a prefilled message.
 */
export function whatsappLink(phone: string, message?: string): string {
  const digits = phone.replace(/\s+/g, "");
  const national = digits.startsWith("0") ? digits.slice(1) : digits;
  const url = `https://wa.me/971${national}`;
  if (!message) return url;
  return `${url}?text=${encodeURIComponent(message)}`;
}
