import { hash, randomUUID } from 'node:crypto';


interface Body {
  username?: string;
  password?: string;
}

export default defineEventHandler(async (event) => {
  const { sessionSalt, usersFile } = useRuntimeConfig(event);
  const body = await readBody<Body>(event);

  const username = body.username ?? '';
  const hashedPassword = hash('sha512', body.password ?? '' + sessionSalt);

  const users = await readJsonFile<User[]>(usersFile, []);
  const user = users.find((u) => u.username === username);

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: `User with username ${username} is undefined`,
    });
  }

  if (user.password !== hashedPassword) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid password',
    });
  }

  const newSession = {
    userId: user.id,
    createdAt: Math.ceil(new Date().getTime() / 1000),
    token: randomUUID(),
  };

  await useStorage('session').setItem<Session>(newSession.token, newSession);

  return { token: newSession.token };
});
