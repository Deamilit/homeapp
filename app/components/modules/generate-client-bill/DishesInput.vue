<template lang="pug">
div
  h2.mb-4 Блюда
  el-table(:data='billTable')
    el-table-column(label='Название')
      template(#default='scope')
        el-select-v2(
          v-model='billRaw[scope.$index].name'
          :options='dishesNamesOptions'
          placeholder='Название блюда'
          filterable
        )
    el-table-column(label='Порции')
      template(#default='scope')
        el-input-number(
          v-model='billRaw[scope.$index].portions'
          :min='0'
        )
    el-table-column(prop='price' label='Цена')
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
type Dish = {
  name: string;
  portions: number;
  price: number;
};

type Props = {
  dishes?: Dish[];
  initData?: Dish[];
};

const props = withDefaults(defineProps<Props>(), {
  dishes: () => [] as Dish[],
  initData: () => [] as Dish[]
});
const emit = defineEmits<{
  update: [bill: readonly Dish[]];
}>();

const dishes = toRef(() => props.dishes);
const initData = toRef(() => props.initData);
const { dishesNamesOptions } = useDishes(dishes);
const {
  billRaw,
  billTable,
  addBillRow,
  removeBillRow,
  moveBillRowBack,
  moveBillRowForward,
} = useBillTable(dishes, initData);

// Composables

function useDishes(dishes: Ref<Dish[]>) {
  const dishesNames = computedFrom(dishes, get('[]>.name'));

  const dishesNamesOptions = computedFrom(
    dishesNames,
    map(singleValueManyKeys(['label', 'value']))
  );

  return {
    dishesNames,
    dishesNamesOptions,
  };
}

function useBillTable(dishes: Ref<Dish[]>, initData: Ref<Dish[]>) {
  const getEmpty = () => ({
    name: '',
    portions: 1,
  });

  const {
    list: billRaw,
    appendEmpty: addBillRow,
    remove: removeBillRow,
    moveForward: moveBillRowForward,
    moveBack: moveBillRowBack,
  } = listCrud([], {
  // } = listCrud(initData.value, {
    getEmpty,
  });

  const billTable = computedFrom(
    billRaw,
    map((b) =>
      pipe(
        dishes.value,
        findFirst<{ name: string }>((p) => p.name === b.name),
        optionMap((p) => (p.price * b.portions) / p.portions),
        getOrElse(() => 0),
        ceilTo(-2),
        (price) => Object.assign({}, b, { price })
      )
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

<style lang="sass" scoped></style>
