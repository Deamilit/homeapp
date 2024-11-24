<template lang="pug">
div
  div
    h2.mb-4 Продукты
    el-table(
      :data='billTable'
    )
      el-table-column(label='Название')
        template(#default='scope')
          el-select-v2(
            v-model='billRaw[scope.$index].name'
            :options='productNamesOptions'
            placeholder='Название продукта'
            filterable
          )
      el-table-column(label='Вес / количество')
        template(#default='scope')
          el-input-number(
            v-if='billRaw[scope.$index].name !== "Прочее"'
            v-model='billRaw[scope.$index].weight'
            :min='0'
          )
      el-table-column(prop='price' label='Цена')
        template(#default='scope')
          el-input-number(
            v-if='billRaw[scope.$index].name === "Прочее"'
            v-model='billRaw[scope.$index].price'
            :min='0'
          )
          span(v-else) {{ scope.row.price }}
      el-table-column(label='Действия')
        template(#default='scope')
          el-tooltip(
            content='Переместить вверх'
            placement='bottom-end'
            :show-after='500'
          )
            el-button(
              @click='moveBillRowBack(scope.$index)'
              :disabled="scope.$index === 0"
              type='primary'
              circle
            )
              template(#icon)
                Icon(
                  name="ic:baseline-arrow-upward" 
                  mode='svg'
                  style='color: #fff;'
                )

          el-tooltip(
            content='Переместить вниз'
            placement='bottom-end'
            :show-after='500'
          )
            el-button(
              @click='moveBillRowForward(scope.$index)'
              :disabled="scope.$index === billTable.length - 1"
              type='primary'
              circle
            )
              template(#icon)
                Icon(
                  name="ic:baseline-arrow-downward" 
                  mode='svg'
                  style='color: #fff;'
                )

          el-tooltip(
            content='Удалить'
            placement='bottom-end'
            :show-after='500'
          )
            el-button(
              @click='removeBillRow(scope.$index)'
              type="danger"
              circle
            )
              template(#icon)
                Icon(name='ic:baseline-delete' mode='svg' style='color: #fff;')

    el-button.w-full.mt-2(@click='addBillRow')
      Icon.mr-1(name='ic:baseline-add-circle' style='color: green;' mode='svg')
      span Добавить
</template>

<script lang="ts" setup>
type Product = {
  name: string;
  weight: number;
  price: number;
};

interface Props {
  products: Product[];
  initData: Product[];
}

const props = withDefaults(defineProps<Props>(), {
  products: () => [],
  initData: () => []
});
const emit = defineEmits<{
  update: [bill: readonly { name: string; weight?: number; price: number }[]];
}>();

const products = toRef(() => props.products);
const initData = toRef(() => props.initData);
const { productNamesOptions } = useProducts(products);
const {
  billRaw,
  billTable,
  addBillRow,
  removeBillRow,
  moveBillRowForward,
  moveBillRowBack,
} = useBillTable(products, initData);

// Composables

function useProducts(products: Ref<Product[]>) {
  const productNames = computedFrom(products, get('[]>.name'));

  const productNamesOptions = computedFrom(
    productNames,
    flow(append('Прочее'), map(singleValueManyKeys(['label', 'value'])))
  );

  return {
    productNames,
    productNamesOptions,
  };
}

function useBillTable(products: Ref<Product[]>, initData: Ref<Product[]>) {
  type ProductRow = {
    name: string;
    weight: number;
  };
  type OtherRow = {
    name: 'Прочее';
    price: number;
  };
  type BillRow = ProductRow | OtherRow;
  const isProduct = (p: BillRow): p is ProductRow => p.name !== 'Прочее';

  const emptyBillRow = (): BillRow => ({
    name: '',
    weight: 0,
  });

  const {
    list: billRaw,
    appendEmpty: addBillRow,
    remove: removeBillRow,
    moveForward: moveBillRowForward,
    moveBack: moveBillRowBack,
  // } = listCrud(initData.value, {
  } = listCrud([], {
    getEmpty: emptyBillRow,
  });

  const billTable = computedFrom(
    billRaw,
    map((b) =>
      isProduct(b)
        ? pipe(
            products.value,
            findFirst<{ name: string }>((p) => p.name === b.name),
            optionMap((p) => (p.price * b.weight) / p.weight),
            getOrElse(() => 0),
            Math.ceil,
            (price) => Object.assign({}, b, { price })
          )
        : b
    )
  );

  watch(billTable, (x) => emit('update', x));

  return {
    billRaw,
    billTable,
    addBillRow,
    removeBillRow,
    moveBillRowForward,
    moveBillRowBack,
  };
}
</script>
