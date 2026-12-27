export const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBanglaNum(n: number | string): string {
  return String(n).replace(/\d/g, (d) => bnDigits[Number(d)]);
}

export function formatPrice(n: number): string {
  // format with comma for thousands then convert to bangla
  const formatted = n.toLocaleString("en-IN");
  return toBanglaNum(formatted);
}

export function unitLabel(unit: string): string {
  const map: Record<string, string> = {
    kg: "প্রতি কেজি",
    litre: "প্রতি লিটার",
    dozen: "প্রতি ডজন",
    piece: "প্রতি পিস",
  };
  return map[unit] || `প্রতি ${unit}`;
}

export function unitShort(unit: string): string {
  const map: Record<string, string> = {
    kg: "কেজি",
    litre: "লিটার",
    dozen: "ডজন",
    piece: "পিস",
  };
  return map[unit] || unit;
}

export function todayBnDate(): string {
  // Bangla date display - simple readable format
  const d = new Date();
  const months = [
    "জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন",
    "জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর",
  ];
  const weekdays = ["রবিবার","সোমবার","মঙ্গলবার","বুধবার","বৃহস্পতিবার","শুক্রবার","শনিবার"];
  return `${weekdays[d.getDay()]}, ${toBanglaNum(d.getDate())} ${months[d.getMonth()]} ${toBanglaNum(d.getFullYear())}`;
}

export function getChangeText(dir: string, pct: number): string {
  if (dir === "flat" || pct === 0) return "—০.০%";
  const sign = pct > 0 ? "▲" : "▼";
  return `${sign} ${toBanglaNum(Math.abs(pct).toFixed(1))}%`;
}

export function changeColor(dir: string, pct: number): string {
  if (dir === "flat" || pct === 0) return "text-gray-500 bg-gray-100";
  if (dir === "up" || pct > 0) return "text-red-600 bg-red-50";
  return "text-green-600 bg-green-50";
}
