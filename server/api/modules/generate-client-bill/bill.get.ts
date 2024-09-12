type Query = {
  id?: string;
}

type Product = {
  name: string;
  weight?: number;
  price: number;
};

type Dish = {
  name: string;
  portions: number;
  price: number;
}

type Bill = {
  id: string;
  timestamp: number;
  user: string;
  title: string;
  exchangeRate: number;
  workTime: number;
  workPrice: number;
  currency: number;
  products: Product[];
  dishes: Dish[]
}

export default defineEventHandler(async (event) => {
  const { id } = getQuery<Query>(event);
  if (!id) return setResponseStatus(event, 400, 'Query id is required');
  const bill = await useStorage('client-bill').getItem<Bill>(id);
  if (!bill) return setResponseStatus(event, 404);
  return bill
});