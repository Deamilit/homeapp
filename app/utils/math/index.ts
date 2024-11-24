export const roundTo =
  (precision: number = 1) =>
  (x: number) => {
    const factor = Math.pow(10, precision);
    return Math.round(x * factor) / factor;
  };

export const ceilTo =
  (precision: number = 1) =>
  (x: number) => {
    const factor = Math.pow(10, precision);
    return Math.ceil(x * factor) / factor;
  };

export const roundToHalf = (x: number) =>
  x % 1 > 0.5 ? Math.ceil(x) : ceilTo(1)(Math.floor(x) + 0.5);
