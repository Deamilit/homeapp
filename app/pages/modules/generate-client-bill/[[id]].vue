<template lang="pug">
.pb-5
  .flex.justify-between.items-center.gap-6.mb-6
    .flex.items-center.gap-4
      NuxtLink(to='/modules/generate-client-bill/history')
        el-button 
          span История
          template(#icon)
            Icon(name='ic:baseline-archive' mode="svg")
    .flex.items-center.gap-4
      el-button-group
        el-button(
          :loading='saveStatus === "pending"'
          :disabled='saveStatus === "pending"'
          type='primary'
          @click='save'
        ) 
          span(v-if='savedId') Перезаписать
          span(v-else) Сохранить
          template(#icon)
            Icon(v-if='savedId' name='ic:baseline-save-as' mode='svg')
            Icon(v-else name='ic:baseline-save' mode='svg')
            
        el-button(
          v-if='savedId'
          @click='() => { savedId = null; save(); }'
          :loading='saveStatus === "pending"'
          :disabled='saveStatus === "pending"'
          type='primary'
        ) 
          span Сохранить как новое
          template(#icon)
            Icon(name='ic:baseline-post-add' mode='svg')

      el-tooltip(
        content="Обновить данные"
        :show-after='500'
      )
        Icon.cursor-pointer(
          v-loading='foodVariantsStatus === "pending"'
          name="ic:baseline-refresh"
          @click='refreshFoodVairants'
        ) 

  el-tabs(v-model='tab')
    el-tab-pane(label='Ввод' name='input')
      el-form(:model='form' label-width="auto")
        el-form-item(label='Заголовок / oписание')
          el-input.max-w-xl(
            v-model='form.title'
            placeholder="Заголовок / oписание"
          )
        
        el-form-item.mt-5(label='Курс ARS/$')
          el-input-number(v-model='form.exchangeRate', :min='0')

        //- el-form-item.mt-5(label='Валюта на оплату') 
        //-   el-switch(
        //-     v-model='isArsCurrency'
        //-     active-text='ARS'
        //-     inactive-text='USD'
        //-   )

        el-form-item.mt-5(label='Ставка работы')
          el-input-number(
            v-model='form.workPrice'
            :min='0'
            placeholder='Ставка'
          )

        el-form-item.mt-5(label='Время работы')
          el-input-number(
            v-model='form.workTime', 
            :min='0'
            placeholder='Время'
          )

        ModulesGenerateClientBillProductsInput.mt-8(
          :products='foodVariants.products'
          :init-data='form.products'
          @update='form.products = $event'
        )

        ModulesGenerateClientBillDishesInput.mt-6(
          :dishes='foodVariants.dishes'
          :init-data='form.dishes'
          @update='form.dishes = $event'
        )
        
    el-tab-pane(label='Предварительный просмотр' name='preview')
      ModulesGenerateClientBillPreview(
        :products='form.products'
        :dishes='form.dishes'
        :work='{ time: form.workTime, price: form.workPrice }'
        :currency='form.currency'
        :exchange-rate='form.exchangeRate'
        :is-showed='tab === "preview"'
      )
</template>

<script lang="ts" setup>
const route = useRoute();

const sortFoodByName = sortBy([
  contramap((x: { name: string }) => x.name)(stringOrd),
]);

const {
  data: foodVariants,
  refresh: refreshFoodVairants,
  status: foodVariantsStatus,
} = useLazyFetch('/api/modules/generate-client-bill/data', {
  default: () => [],
  transform: (foodVariants) =>
    pipe(
      foodVariants,
      modify('products', sortFoodByName),
      modify('dishes', sortFoodByName)
    ),
});

// TODO clear unused fields
const form = ref({
  title: '',
  exchangeRate: 0,
  workTime: 0,
  workPrice: 9,
  products: Array.from({ length: 10 }).map(() => ({name: '', price: 0})),
  dishes: [],
  currency: 'usd',
})
const { execute: loadBill } = useFetch(
  '/api/modules/generate-client-bill/bill',
  {
    immediate: false,
    default: () => ({
      title: '',
      exchangeRate: 0,
      workTime: 0,
      workPrice: 9,
      products: [],
      dishes: [],
      currency: 'usd',
    }),
    pick: [
      'title',
      'exchangeRate',
      'workTime',
      'workPrice',
      'products',
      'dishes',
      'currency',
    ],
    onRequest({ options }) {
      if (route.params.id === '') return;
      options.params = { id: route.params.id };
    },
    transform(x: any) {
      form.value = x;
    }
  }
);

const isArsCurrency = ref(false);
watch(isArsCurrency, (newIsArsCurrency) => {
  form.value.currency = newIsArsCurrency ? 'ars' : 'usd';
});

const {
  data: savedId,
  execute: save,
  status: saveStatus,
} = useFetch('/api/modules/generate-client-bill/save', {
  method: 'post',
  immediate: false,
  body: form,
  watch: false,
  onRequestError({ error }) {
    ElMessage.error(error.toString());
  },
  onResponse() {
    ElMessage.success('Запись успешно сохранена');

  },
  onRequest({ options }) {
    if (savedId.value) {
      options.query = { id: savedId.value };
    }
  },
});

if (route.params.id !== '') {
  loadBill();
  savedId.value = route.params.id as string;
}

const tab = ref<'input' | 'preview'>('input');
</script>
