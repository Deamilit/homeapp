import { randomUUID } from 'node:crypto';

type Product = {
  name: string;
  weight?: number;
  price: number;
};

type Dish = {
  name: string;
  portions: number;
  price: number;
};

type Body = {
  title: string;
  exchangeRate: number;
  workTime: number;
  workPrice: number;
  products: Product[];
  dishes: Dish[];
  currency: 'usd' | 'ars';
};

const timer = (t: number) => new Promise((res) => setTimeout(res, t));

export default defineEventHandler(async (event) => {
  const data = await readBody<Body>(event);
  const user = await getUserBySession(event);
  const idToUpdate = getQuery(event).id as string | undefined;

  await timer(2500);

  if (idToUpdate !== undefined) {
    const existItem = await useStorage('client-bill').hasItem(idToUpdate);
    if (!existItem) {
      return setResponseStatus(
        event,
        404,
        `Item with id '${idToUpdate}' is undefined`
      );
    }
  }

  const id = idToUpdate ?? randomUUID();
  const dataWithDefault = Object.assign(
    {},
    {
      id,
      timestamp: Date.now(),
      user: user?.id ?? null,
      title: '',
      exchangeRate: 0,
      workTime: 0,
      workPrice: 9,
      products: [] as Product[],
      dishes: [] as Dish[],
      currency: 'usd',
    },
    data
  );

  await useStorage('client-bill').setItem(id, dataWithDefault);

  return id;
});
