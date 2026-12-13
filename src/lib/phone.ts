// Turns "+91 9797-688095" or "09797 688095" into 919797688095
export function toDialNumber(phone?: string | null) {
  const digits = phone?.replace(/\D/g, "").replace(/^0/, "") ?? "";
  if (!digits) return null;
  return digits.length === 10 ? `91${digits}` : digits;
}
