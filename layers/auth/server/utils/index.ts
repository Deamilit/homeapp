import { readFile } from 'node:fs/promises';
import type { H3Event } from 'h3';

export interface User {
  id: string;
  username: string;
  password: string;
}

export const readJsonFile = async <T>(path: string, defaultValue: T) => {
  try {
    const buffer = await readFile(path);
    const result: T = JSON.parse(buffer.toString());
    return result;
  } catch {
    return defaultValue;
  }
};

export const readBearerToken = (event: H3Event) => {
  const headers = getRequestHeaders(event);
  const token = headers.authorization?.startsWith?.('Bearer ')
    ? headers.authorization.slice(7)
    : undefined;

  return token;
};

export const readAuthCookie = (event: H3Event): string | undefined => {
  const cookies = parseCookies(event);
  return cookies['auth.token'];
};
