function subtractDays(date: string, days: number): string {
  const currentDate = new Date(`${date}T00:00:00`);
  currentDate.setDate(currentDate.getDate() - days);

  return currentDate.toISOString().slice(0, 10);
}

export function calculateCurrentStreak(
  completions: string[],
  today = new Date().toISOString().slice(0, 10),
): number {
  const uniqueCompletions = Array.from(new Set(completions)).sort();

  if (!uniqueCompletions.includes(today)) {
    return 0;
  }

  let streak = 0;
  let dayOffset = 0;

  while (uniqueCompletions.includes(subtractDays(today, dayOffset))) {
    streak += 1;
    dayOffset += 1;
  }

  return streak;
}
