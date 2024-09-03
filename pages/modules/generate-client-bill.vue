<template lang="pug">
.pb-5
  .flex.justify-end
    el-tooltip(
      content="Обновить данные"
      :show-after='500'
    )
      Icon.cursor-pointer(
        v-loading='foodVariantsStatus === "pending"'
        name="ep:refresh-right"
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
          @update='form.products = $event'
        )

        ModulesGenerateClientBillDishesInput.mt-6(
          :dishes='foodVariants.dishes'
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

const isArsCurrency = ref(false);

const form = ref({
  title: '',
  exchangeRate: 0,
  workTime: 0,
  workPrice: 9,
  products: [],
  dishes: [],
  currency: 'usd',
});

watch(isArsCurrency, (newIsArsCurrency) => {
  form.value.currency = newIsArsCurrency ? 'ars' : 'usd';
});

const tab = ref<'input' | 'preview'>('input');
</script>
