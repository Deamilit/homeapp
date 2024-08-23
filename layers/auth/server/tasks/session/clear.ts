export default defineTask({
  meta: {
    name: 'session:clear',
    description: 'Remove expired sessions',
  },
  async run() {
    console.log('Running session clean task...');

    const { sessionLifeTime } = useRuntimeConfig();
    const sessionStorage = useStorage('session');

    const sessionsKeys = await sessionStorage.getKeys();
    let counter = 0;
    for (const sessionKeys of sessionsKeys) {
      const session = await sessionStorage.getItem<Session>(sessionKeys);

      if (session === null) continue;
      if (isExpiredSession(sessionLifeTime, session)) {
        await sessionStorage.removeItem(sessionKeys);
        counter++;
      }
    }

    console.log(`${counter} session(s) deleted`);
    return { result: { count: counter } };
  },
});
