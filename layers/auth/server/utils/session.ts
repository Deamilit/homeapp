import type { H3Event } from 'h3';

export interface Session {
  userId: string;
  createdAt: number;
  token: string;
}

export const isExpiredSession = (sessionLifeTime: number, session: Session) => {
  const now = Math.ceil(new Date().getTime() / 1000);
  return now - session.createdAt > sessionLifeTime || now < session.createdAt;
};

export const getUserBySession = async (event: H3Event): Promise<User | undefined> => {
  const token = readBearerToken(event);

  if (token === undefined) return;
  const session = await useStorage('session').getItem<Session>(token);

  if (session === null) return;

  const { usersFile } = useRuntimeConfig(event);
  const users = await readJsonFile<User[]>(usersFile, []); 
  const user = users.find((u) => u.id === session.userId);

  if (user === undefined) return;
  return user;
}