export default defineEventHandler(async (event) => {
  const token = readBearerToken(event) ?? '';
  const existUserSession = await useStorage('session').hasItem(token);

  if (existUserSession) {
    await useStorage('session').removeItem(token);
    return setResponseStatus(event, 200);
  }

  return setResponseStatus(event, 404);
});
