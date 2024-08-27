import { hash, randomUUID } from 'node:crypto';

interface Body {
  username?: string;
  password?: string;
}

export default defineEventHandler(async (event) => {
  const { sessionSalt, usersFile } = useRuntimeConfig(event);

  const body = await readBody<Body>(event);

  const username = body.username ?? '';
  const hashedPassword = hash('sha512', (body.password ?? '') + sessionSalt);

  const users = await readJsonFile<User[]>(usersFile, []);
  const user = users.find((u) => u.username === username);

  if (!user) {
    return setResponseStatus(
      event,
      404,
      `User with username ${username} is undefined`
    );
  }

  if (user.password !== hashedPassword) {
    return setResponseStatus(event, 401, 'Invalid password');
  }

  const newSession = {
    userId: user.id,
    createdAt: Math.ceil(new Date().getTime() / 1000),
    token: randomUUID(),
  };

  await useStorage('session').setItem<Session>(newSession.token, newSession);

  return { token: newSession.token };
});
