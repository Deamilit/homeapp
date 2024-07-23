<template lang="pug">
div(ref='previewContainer')
  div
    h2.mb-4 Продукты
    el-table(
      :data='props.products'
      show-summary
      :summary-method='getSummary'
    )
      el-table-column(label='Название' prop='name')
      el-table-column(label='Вес (граммы) / количество' prop='weight')
      el-table-column(label='Стоимость (ARS)' prop='price')

  div.mt-6
    h2.mb-4 Работа
    el-table(
      v-if='work'
      :data='[work]'
    )
      el-table-column(label='Стоимость часа ($)' prop='price')
      el-table-column(label='Время (часов)' prop='time')
      el-table-column(label='Итого ($)' prop='cost')

  p.mt-5(v-if='work')
    b Итого: 
    span {{ total }}$

//- el-image.preview-image(
//-   v-if='props.products.length > 0'
//-   :src='imageUrl'
//- )
//-   template(#error)
//-     .preview-error
//-       Icon(
//-         name='ep:warn-triangle-filled' 
//-         mode='svg'
//-         size='3rem'
//-         style='color'
//-       )
//-       div Ошибка
</template>

<script lang="ts" setup>
import { toJpeg } from 'html-to-image';
import type { TableColumnCtx } from 'element-plus';

type Product = {
  name: string;
  weight: number;
  price: number;
};

type Work = {
  time: number;
  price: number;
};

interface Props {
  products?: Product[];
  work?: Work;
  currency?: 'ars' | 'usd';
  exchangeRate?: number;
  isShowed?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isShowed: true,
  products: () => [] as Product[],
  currency: 'usd',
});

const previewContainer = ref<HTMLElement | null>(null);
const imageUrl = ref('');

const work = computedFrom(
  toRef(() => props.work),
  nullChecker(
    (x) => pipe(x, upsert('', 'cost', roundTo(x.price * x.time, 1))),
    () => null
  )
);

const productsTotal = computedFrom(
  toRef(() => props.products),
  flow(
    reduce(0, (acc, x) => x.price + acc),
    Math.round
  )
);

const productsTotalUsd = computedFrom(
  toRef(() => props.exchangeRate),
  nullChecker(
    (r) => roundTo(productsTotal.value / r, 1),
    () => 0
  )
);

const total = computedFrom(
  work,
  nullChecker(
    (w) => productsTotalUsd.value + w.cost,
    () => productsTotal.value
  )
);

interface SummaryMethodProps<T = Product> {
  columns: TableColumnCtx<T>[];
  data: T[];
}
const getSummary = ({ columns }: SummaryMethodProps) => {
  const totalWithUsd = (xArs: number, xUsd: number) =>
    h('div', [h('div', [xArs]), h('div', [`(${xUsd}$)`])]);

  return columns.map((column) => {
    switch (column.property) {
      case 'name':
        return 'Итого';
      case 'price':
        const result =
          props.currency === 'ars' || props.exchangeRate === undefined
            ? productsTotal.value
            : totalWithUsd(productsTotal.value, productsTotalUsd.value);
        return result;
      default:
        return '';
    }
  });
};

watch(
  () => [props.products, props.isShowed],
  async () => {
    if (previewContainer.value === null || !props.isShowed) return;

    const url = await toJpeg(previewContainer.value, {
      fontEmbedCSS: '',
      width: 500,
      height: 500,
      // canvasWidth: 1800,
      // canvasHeight: 700,
      backgroundColor: '#fff',
      style: { display: 'block' },
    }).catch((err) => {
      ElMessage.error(`Что-то пошло не так: ${err.toString()}`);
      return '';
    });

    imageUrl.value = url;
  }
);
</script>

<style lang="sass" scoped>
.preview-image
  width: min(100%, 350px)

.preview-error
  width: 100%
  height: 350px
  background: #eaeaea
  display: flex
  flex-direction: column
  align-items: center
  justify-content: center
  color: #ccc
  padding: 10px
</style>
