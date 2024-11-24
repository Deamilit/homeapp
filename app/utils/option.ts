import { some, none, type Option } from 'fp-ts/Option';
import { type Predicate } from 'fp-ts/Predicate';

export const noneWhen =
  <T>(p: Predicate<T>) =>
  (mx: Option<T>) =>
    optionFilterMap((x: T) => (p(x) ? none : some(x)))(mx);

export const whenValue =
  <A, B>(fn: (x: A) => B | null) =>
  (x?: A | null | undefined) =>
    nullChecker(fn, () => null)(x);
