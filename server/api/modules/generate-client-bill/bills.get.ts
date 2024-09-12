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

export default defineEventHandler(async () => {
  const storage = useStorage('client-bill');
  const clientBillIds = await storage.getKeys();

  // TODO Promise all
  const result = [];
  for (const id of clientBillIds) {
    const bill = await storage.getItem<Bill>(id);
    if (bill === null) continue;
    result.push(bill);
  }

  return result;
});