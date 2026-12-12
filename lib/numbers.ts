export function money(value: unknown): string {
  const num = Number(value);
  return new Intl.NumberFormat("en-RW", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num) + " RWF";
}

export function moneyRaw(value: unknown): string {
  return Number(value).toFixed(2);
}

export function nextBusinessNumber(prefix: string) {
  const date = new Date();
  const stamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
    String(date.getHours()).padStart(2, "0"),
    String(date.getMinutes()).padStart(2, "0"),
    String(date.getSeconds()).padStart(2, "0"),
  ].join("");

  return `${prefix}-${stamp}`;
}
