<template lang="pug">
div
  el-breadcrumb.mb-8
    el-breadcrumb-item(to='/') Главная
    el-breadcrumb-item(to='/modules/generate-client-bill') Создать чек
    el-breadcrumb-item История чеков

  .modules-container
    NuxtLink(
      v-for='bill in bills'
      :key='bill.id'
      :to='{ name: "modules-generate-client-bill-id", params: { id: bill.id } }'
    )
      el-card
        h3.text-xl {{ bill.title }}

        template(#footer)
          p.text-sm.text-neutral-600 {{ bill.date }}
</template>

<script lang="ts" setup>
const { data: bills } = useFetch(
  '/api/modules/generate-client-bill/bills',
  {
    default: () => [],
    transform: (xs) =>
      pipe(
        xs,
        map((x) =>
          Object.assign({}, x, {
            date: timestampToDate(x.timestamp),
          })
        ),
        (xs) =>
          xs
            .slice()
            .sort(
              (
                { timestamp: timestamp1 },
                { timestamp: timestamp2 }
              ) => timestamp2 - timestamp1
            )
      ),
  }
)
</script>

<style lang="sass" scoped></style>
