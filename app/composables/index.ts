export const computedFrom = <Input, Output>(
  x: Ref<Input> | Input,
  fn: (a: Input) => Output
) => computed(() => fn(isRef(x) ? x.value : x));
