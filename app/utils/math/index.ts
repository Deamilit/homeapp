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
