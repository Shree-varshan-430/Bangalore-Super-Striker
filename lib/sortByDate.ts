export interface DatedItem {
  date?: string;
  createdAt?: string;
}

export function sortByDateDesc<T extends DatedItem>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const timeA = Date.parse(a.date || a.createdAt || "") || 0;
    const timeB = Date.parse(b.date || b.createdAt || "") || 0;
    if (timeB !== timeA) return timeB - timeA;
    const createdA = Date.parse(a.createdAt || "") || 0;
    const createdB = Date.parse(b.createdAt || "") || 0;
    return createdB - createdA;
  });
}
