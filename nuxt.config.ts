import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const rootDir = fileURLToPath(dirname(import.meta.url));

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4
  },
  extends: ['./layers/auth'],
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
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
    notionKey: process.env.NUXT_NOTION_KEY,
    notionProductsDatabaseId: process.env.NUXT_NOTION_PRODUCTS_DATABASE_ID,
    notionDishesDatabaseId: process.env.NUXT_NOTION_DISHES_DATABASE_ID,
    logsDir: join(rootDir, './.logs'),
    dataDir: join(rootDir, './.data'),
  },
  app: {
    head: {
      title: 'Homeapp',
      link: [{ rel: 'icon', href: '/favicon.svg' }],
    },
  },
  imports: {
    dirs: ['utils/math'],
    presets: [
      {
        from: 'fp-ts/function',
        imports: ['flow', 'pipe', 'constant'],
      },
      {
        from: 'fp-ts/ReadonlyArray',
        imports: ['map', 'append', 'findFirst', 'reduce', 'compact'],
      },
      {
        from: 'fp-ts/Array',
        imports: ['sortBy'],
      },
      {
        from: 'fp-ts/ReadonlyRecord',
        imports: [
          {
            name: 'map',
            as: 'mapRecord',
          },
        ],
      },
      {
        from: 'fp-ts/Option',
        imports: [
          'getOrElse',
          'orElse',
          'toUndefined',
          'toNullable',
          'fromNullable',
          {
            name: 'map',
            as: 'optionMap',
          },
          {
            name: 'flatMap',
            as: 'optionFlatMap',
          },
          {
            name: 'filterMap',
            as: 'optionFilterMap',
          },
        ],
      },
      {
        from: 'fp-ts/string',
        imports: [
          {
            name: 'Ord',
            as: 'stringOrd',
          },
        ],
      },
      {
        from: 'fp-ts/Ord',
        imports: ['contramap'],
      },
      {
        from: 'fp-ts-std/ReadonlyArray',
        imports: ['sum'],
      },
      {
        from: 'fp-ts-std/ReadonlyRecord',
        imports: ['pick'],
      },
      {
        from: 'fp-ts-std/Function',
        imports: ['ifElse'],
      },
      {
        from: 'spectacles-ts',
        imports: ['get', 'set', 'upsert', 'modify', 'rename'],
      },
    ],
  },
});
