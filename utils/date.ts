export const getTimestampDateValues = (t: number) =>
  pipe(
    t,
    (x) => new Date(x),
    (x) => ({
      year: x.getFullYear(),
      month: x.getMonth() + 1,
      day: x.getDate(),
    })
  );

export const getTimestampValues = (t: number) =>
  pipe(
    t,
    (x) => new Date(x),
    (x) => ({
      year: x.getFullYear(),
      month: x.getMonth() + 1,
      day: x.getDate(),
      hour: x.getHours(),
      minute: x.getMinutes(),
      second: x.getSeconds(),
    })
  );

const padLeftDate = (x: number) => `0${x}`.slice(-2);

export const timestampToDate = (t: number) =>
  pipe(
    t,
    getTimestampDateValues,
    mapRecord(padLeftDate),
    ({ year, month, day }) => `${day}.${month}.${year}`
  );
