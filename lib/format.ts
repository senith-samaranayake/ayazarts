export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Age in whole years on the given date, computed from an ISO "YYYY-MM-DD" birth date. */
export function ageOn(birthDate: string, today: Date = new Date()): number {
  const [year, month, day] = birthDate.split("-").map(Number);
  const currentMonth = today.getMonth() + 1;
  const hasHadBirthday = currentMonth > month || (currentMonth === month && today.getDate() >= day);
  return today.getFullYear() - year - (hasHadBirthday ? 0 : 1);
}

export function formatBirthDate(birthDate: string): string {
  const [year, month, day] = birthDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
