import { Client } from '@notionhq/client';
import jp from 'jsonpath';

type Product = {
  name: string;
  price: number;
  weight: number;
}

export default defineEventHandler(async (event): Promise<Product[]> => {
  const config = useRuntimeConfig(event);

  const notion = new Client({
    auth: config.notionKey,
  });

  const notionDB = await notion.databases.query({
    database_id: config.notionDatabaseId,
  });

  const values = jp.query(notionDB, '$.results[*].properties');

  const result = values.map((v) => ({
    name: jp.value(v, '$.Nombre.title[0].plain_text') as string,
    price: jp.value(v, '$.Precio.number') as number,
    weight: jp.value(v, '$.Cantidad.number') as number,
  }));
  
  return result;
});
