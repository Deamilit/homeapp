export default defineEventHandler(async (event) => {
  const token = readBearerToken(event) ?? '';
  const userSession = await useStorage('session').getItem<Session>(token);

  if (!userSession) {
    return null;
  }

  const { sessionLifeTime } = useRuntimeConfig(event);
  if (isExpiredSession(sessionLifeTime, userSession)) {
    return null;
  }

  return { token };
});
