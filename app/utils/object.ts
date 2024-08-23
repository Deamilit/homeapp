export const singleValueManyKeys =
  <K extends string>(keys: K[]) =>
  <T>(value: T): Record<K, T> =>
    keys.reduce(
      (acc, key) => Object.assign(acc, { [key]: value }),
      {} as Record<K, T>
    );
