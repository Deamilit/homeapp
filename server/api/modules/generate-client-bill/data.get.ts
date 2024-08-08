import { Client, isFullPage } from '@notionhq/client';

type Product = {
  name: string;
  price: number;
  weight: number;
};

type Dish = {
  name: string;
  price: number;
  portions: number;
};

type RichTextItemResponse = {
  plain_text: string;
};

type TitleCell = {
  type: 'title';
  title: RichTextItemResponse[];
};
const getTitleCellValue = (x: TitleCell) => x.title[0]?.plain_text ?? '';
type RichTextCell = {
  type: 'rich_text';
  rich_text: RichTextItemResponse[];
};
const getRichTextCellValue = (x: RichTextCell) =>
  x.rich_text[0]?.plain_text ?? '';
type NumberCell = {
  type: 'number';
  number: number | null;
};
const getNumberCellValue = (x: NumberCell, defaultValue: number = 0) =>
  x.number ?? defaultValue;

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);

  const notion = new Client({
    auth: config.notionKey,
  });

  const queries = await [
    config.notionProductsDatabaseId,
    config.notionDishesDatabaseId,
  ].map((id) => notion.databases.query({ database_id: id }));
  const responses = await Promise.all(queries);

  const products: readonly Product[] = responses[0].results
    .filter(isFullPage)
    .map(({ properties: x }) => ({
      name: getTitleCellValue(x.Nombre as TitleCell),
      price: getNumberCellValue(x.Precio as NumberCell),
      weight: getNumberCellValue(x.Cantidad as NumberCell),
    }));

  const dishes: readonly Dish[] = responses[1].results
    .filter(isFullPage)
    .map(({ properties: x }) => ({
      name: getTitleCellValue(x.Nombre as TitleCell),
      price: getNumberCellValue(x.Precio as NumberCell),
      portions: getNumberCellValue(x.Porcion as NumberCell, 1),
    }));

  return {
    products,
    dishes,
  };
});
