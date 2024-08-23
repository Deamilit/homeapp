type Options<T> = Partial<{
  getEmpty: () => T;
}>;

type Result<T> = {
  list: Ref<T[]>,
  append: (v: T) => void,
  remove: (i: number) => void,
  read: (i: number) => T,
  update: (i: number, v: T) => void,
  appendEmpty?: () => void
}

export default function listCrud<T>(
  target: Ref<T[]> | T[],
  { getEmpty }: Options<T> = {}
): Result<T> {
  const list = (isRef(target) ? target : ref<T[]>(target)) as Ref<T[]>;

  const append = (value: T) => {
    list.value = [...list.value, value];
  };
  const remove = (index: number) => {
    list.value.splice(index, 1);
  };

  const read = (index: number): T => list.value[index];
  const update = (index: number, value: T) => {
    list.value.splice(index, 1, value);
  };

  const result: Result<T> = {
    list,
    append,
    remove,
    read,
    update,
  };

  if (getEmpty !== undefined) {
    result.appendEmpty = () => append(getEmpty());
  }

  return result;
}
