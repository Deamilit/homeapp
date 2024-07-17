<template lang="pug">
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

      ModulesGenerateClientBillInput.mt-8(
        :products='products'
        @update='form.tableResult = $event'
      )
      
  el-tab-pane(label='Предварительный просмотр' name='preview')
    ModulesGenerateClientBillPreview(
      :products='form.tableResult'
      :work='{ time: form.workTime, price: form.workPrice }'
      :currency='form.currency'
      :exchange-rate='form.exchangeRate'
      :is-showed='tab === "preview"'
    )
</template>

<script lang="ts" setup>
const { data: products } = useLazyFetch(
  '/api/modules/generate-client-bill/data',
  {
    default: () => [],
    transform: (x) => x.slice().sort((x, y) => (x.name < y.name ? -1 : 1)),
  }
);

const isArsCurrency = ref(false);

const form = ref({
  title: '',
  exchangeRate: 0,
  workTime: 0,
  workPrice: 9,
  tableResult: [],
  currency: 'usd',
});

watch(isArsCurrency, (newIsArsCurrency) => {
  form.value.currency = newIsArsCurrency ? 'ars' : 'usd';
});

const tab = ref<'input' | 'preview'>('input');
</script>
