<template lang="pug">
.modules-container
  NuxtLink(to='/modules/generate-client-bill')
    el-card(shadow="hover")
      span Создать чек
</template>

<style lang="sass" scoped>
.modules-container
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(0, $max-card-width))
</style>
