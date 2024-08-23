import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const defaultTokenLifeTime = 60 * 60 * 24 * 7; // 1 week

export default defineNuxtConfig({
  modules: ['@sidebase/nuxt-auth'],
  auth: {
    baseURL: '/api/auth',
    globalAppMiddleware: true,
    provider: {
      type: 'local',
      pages: { login: '/login' },
      endpoints: {
        signIn: { path: '/login', method: 'post' },
        signOut: { path: '/logout', method: 'post' },
        getSession: { path: '/session', method: 'get' },
      },
      token: {
        // TODO here don't work runtime config
        maxAgeInSeconds: defaultTokenLifeTime,
      },
    },
  },
  runtimeConfig: {
    sessionSalt: '',
    usersFile: join(
      dirname(fileURLToPath(import.meta.url)),
      '../../.data/users.json'
    ),
    sessionLifeTime: defaultTokenLifeTime,
  },
});
