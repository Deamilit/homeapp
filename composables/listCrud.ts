type Options<T> = Partial<{
  getEmpty: () => T;
}>;

type Result<T> = {
  list: Ref<T[]>;
  append: (v: T) => void;
  remove: (i: number) => void;
  read: (i: number) => T;
  update: (i: number, v: T) => void;
  appendEmpty?: () => void;
  swap: (i1: number, i2: number) => void;
  moveForward: (i: number, looped: boolean) => void;
  moveBack: (i: number, looped: boolean) => void;
};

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

  const swap = (index1: number, index2: number) => {
    const el1 = list.value[index1];
    const el2 = list.value[index2];
    list.value.splice(index1, 1, el2);
    list.value.splice(index2, 1, el1);
  };

  const moveForward = (index: number, looped = true) => {
    const nextIndex = looped
      ? (index + 1) % list.value.length
      : Math.min(list.value.length - 1, index + 1);
    swap(index, nextIndex);
  };

  const moveBack = (index: number, looped = true) => {
    const prevIndex = looped
      ? (list.value.length + index - 1) % list.value.length
      : Math.max(0, index - 1);
    swap(index, prevIndex);
  };

  const result: Result<T> = {
    list,
    append,
    remove,
    read,
    update,
    swap,
    moveForward,
    moveBack,
  };

  if (getEmpty !== undefined) {
    result.appendEmpty = () => append(getEmpty());
  }

  return result;
}
