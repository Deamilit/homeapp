<template lang="pug">
div(ref='previewContainer')
  el-table.mt-2(
    :data='tableData'
  )
    el-table-column(label='Название' prop='name')
    el-table-column(label='Количество' prop='quantity')
    el-table-column(label='Стоимость' prop='price')

//- el-image.preview-image(
//-   v-if='props.products.length > 0 || props.dishes.length > 0'
//-   :src='imageUrl'
//- )
//-   template(#error)
//-     .preview-error
//-       Icon(
//-         name='ic:round-warning' 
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
  weight?: number;
  price: number;
};

type Dish = {
  name: string;
  portions: number;
  price: number;
};

type Work = {
  time: number;
  price: number;
};

interface Props {
  products?: Product[];
  dishes?: Dish[];
  work?: Work;
  currency?: 'ars' | 'usd';
  exchangeRate?: number;
  isShowed?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isShowed: true,
  products: () => [] as Product[],
  dishes: () => [] as Dish[],
  currency: 'usd',
});

const roundByLari = (x: number) => {
  const integer = Math.floor(x);
  const decimal = x - integer;

  if (decimal < 0.2) {
    return integer;
  } else if (decimal < 0.7) {
    return integer + 0.5;
  } else {
    return integer + 1;
  }
}

const previewContainer = ref<HTMLElement | null>(null);
const imageUrl = ref('');

const work = computedFrom(
  toRef(() => props.work),
  whenValue((x) => Object.assign({}, x, { cost: x.price * x.time }))
);

const exchangeRate = toRef(() => props.exchangeRate);

const { ars: productsTotalArs, usd: productsTotalUsd } = useTableTotal({
  target: toRef(() => props.products),
  exchangeRate,
  precision: 2,
});

const { ars: dishesTotalArs, usd: dishesTotalUsd } = useTableTotal({
  target: toRef(() => props.dishes),
  exchangeRate,
  precision: 2,
});

const total = computed(
  () => {
    const totalIngridients = roundByLari(
      productsTotalUsd.value + dishesTotalUsd.value
    );

    return work.value?.cost !== undefined
      ? totalIngridients + work.value?.cost
      : totalIngridients;
  }
  // pipe(
  //   [productsTotalUsd.value, dishesTotalUsd.value, work.value?.cost],
  //   map(fromNullable),
  //   compact,
  //   sum,
  //   roundTo(0)
  // )
);

type TotalTable = {
  name?: string;
  quantity?: number;
  price?: number | string;
};
const tableData = computed(() =>
  [
    // props.products.map(rename('weight', 'quantity')),
    // props.dishes.map(rename('portions', 'quantity')),
    props.products.map((x) => Object.assign({}, x, { quantity: x.weight })),
    props.dishes.map((x) => Object.assign({}, x, { quantity: x.portions })),
    [
      {
        price: `${productsTotalArs.value + dishesTotalArs.value} (${roundByLari(
          productsTotalUsd.value + dishesTotalUsd.value
        )}$)`,
      },
    ],
    work.value
      ? [{ name: 'Работа', quantity: work.value.time, price: work.value.cost }]
      : [],
    [{ name: 'Итого', price: `${total.value}$` }],
  ]
    .filter((xs) => xs.length > 0)
    .reduce(
      (acc, xs, index) => (index === 0 ? xs : [...acc, {}, ...xs]),
      [] as TotalTable[]
    )
);

// watch(
//   () => Object.entries(props),
//   async () => {
//     if (previewContainer.value === null || !props.isShowed) return;

//     const url = await toJpeg(previewContainer.value, {
//       skipAutoScale: true,
//       fontEmbedCSS: '',
//       width: 500,
//       height: 500,
//       // canvasWidth: 1800,
//       // canvasHeight: 700,
//       backgroundColor: '#fff',
//       style: { display: 'block' },
//     }).catch((err) => {
//       ElMessage.error(`Что-то пошло не так: ${err.toString()}`);
//       return '';
//     });

//     imageUrl.value = url;
//   }
// );

// Composables

interface useTableTotalParams {
  target: Ref<Array<{ price: number }>>;
  exchangeRate: Ref<number | null | undefined>;
  precision: number;
}
function useTableTotal({
  target,
  exchangeRate,
  precision,
}: useTableTotalParams) {
  const ars = computedFrom(target, flow(get('[]>.price'), sum, Math.round));

  const usd = computedFrom(
    exchangeRate,
    zeroChecker((r) => ceilTo(precision)(ars.value / r), constant(0))
  );

  return { ars, usd };
}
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
