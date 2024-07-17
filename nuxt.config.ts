// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
    '@element-plus/nuxt',
    '@nuxt/fonts',
    '@nuxtjs/tailwindcss',
  ],
  css: ['normalize.css/normalize.css', '@/assets/styles/global.sass'],
  vite: {
    css: {
      preprocessorOptions: {
        sass: {
          additionalData: `
            @use "~/assets/styles/_variables.sass" as *
            @use "~/assets/styles/_mixins.sass" as *
          `,
        },
      },
    },
  },
  runtimeConfig: {
    notionKey: process.env.NOTION_API_KEY,
    notionDatabaseId: process.env.NOTION_DB_ID,
  },
  app: {
    head: {
      title: 'Homeapp',
      link: [{ rel: 'icon', href: '/favicon.svg' }],
    },
  }
});
