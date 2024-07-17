<template lang="pug">
header.main-container.main-header
  NuxtLink.logo(to="/" style="height: 100%;")
    Icon.logo__image(name='ep:home-filled' mode='svg')
</template>

<style lang="sass" scoped>
.main-header
  @include padding-y($header-padding)
  height: $header-height
  background-color: #ededed
  
.logo
  height: 100%
  overflow: hidden
  color: $logo-color
  
  &__image
    height: 100%
    width: auto
</style>