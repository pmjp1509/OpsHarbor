export const escapeRegex = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const positiveInteger = (
  value: unknown,
  fallback: number,
  maximum: number
): number => {
  const parsed = typeof value === "string" ? Number(value) : Number.NaN;

  if (!Number.isSafeInteger(parsed) || parsed < 1) {
    return fallback;
  }

  return Math.min(parsed, maximum);
};

export const normalizeTaskPagination = (
  pageNumber: unknown,
  pageSize: unknown
) => ({
  pageNumber: positiveInteger(pageNumber, 1, 1_000_000),
  pageSize: positiveInteger(pageSize, 10, 100),
});
