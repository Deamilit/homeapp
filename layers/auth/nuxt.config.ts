import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const defaultTokenLifeTime = 60 * 60 * 24 * 7; // 1 week
const currentDir = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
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
      currentDir,
      '../../.data/users.json'
    ),
    dataDir: join(currentDir, '../../.data'),
    sessionLifeTime: defaultTokenLifeTime,
  },
  nitro: {
    experimental: {
      tasks: true,
    },
    tasks: {
      'session:clear': {
        description: 'Remove expired sessions',
      },
    },
    scheduledTasks: {
      '* 3 * * *': ['session:clear'],
    },
  },
});
