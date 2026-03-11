export const roundStat = (value: string | number): string | number => {
  const num = typeof value === "string" ? parseFloat(value) : value;
  return Number.isNaN(num) ? value : Number(num.toFixed(3));
};
