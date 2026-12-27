export function sortByDisplayOrder<T extends { sortOrder?: number }>(items: readonly T[]): T[] {
  return [...items].sort(
    (a, b) =>
      (a.sortOrder ?? Number.MAX_SAFE_INTEGER) -
      (b.sortOrder ?? Number.MAX_SAFE_INTEGER),
  );
}
