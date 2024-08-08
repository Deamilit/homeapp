export const nullChecker =
  <I, O>(onValue: (a: I) => O, onEmpty: () => O) =>
  (x?: I | null) =>
    pipe(x, fromNullable, optionMap(onValue), getOrElse(onEmpty));

export const zeroChecker =
  <O>(onValue: (a: number) => O, onEmpty: () => O) =>
  (x?: number | null) =>
    pipe(
      x,
      fromNullable,
      noneWhen((x) => x === 0),
      optionMap(onValue),
      getOrElse(onEmpty)
    );
