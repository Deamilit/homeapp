export const nullChecker =
  <I, O>(onValue: (a: I) => O, onEmpty: () => O) =>
  (x?: I | null) =>
    pipe(x, fromNullable, optionMap(onValue), getOrElse(onEmpty));
