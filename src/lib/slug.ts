// utility function to remove outside space, convert
// spaces into hyphens and removes symbols excluding hyphens
export function getHabitSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}
