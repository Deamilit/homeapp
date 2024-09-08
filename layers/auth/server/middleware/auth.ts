export default eventHandler(async (event) => {
  if (!event.path.startsWith('/api') || event.path === '/api/auth/login')
    return;
  const user = await getUserBySession(event);
  if (!user) {
    throw createError({
      statusMessage: 'Unauthenticated',
      statusCode: 403,
    });
  }
});
