const publicApi = ['/api/auth/login', '/api/auth/session'];

export default eventHandler(async (event) => {
  if (!event.path.startsWith('/api') || publicApi.includes(event.path)) return;
  const user = await getUserBySession(event);
  if (!user) {
    throw createError({
      statusMessage: 'Unauthenticated',
      statusCode: 403,
    });
  }
});
