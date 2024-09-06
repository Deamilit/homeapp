import { join } from 'node:path';
import fsDriver from 'unstorage/drivers/fs';

export default defineNitroPlugin(() => {
  const storage = useStorage();

  const { dataDir } = useRuntimeConfig();

  const sessionStorage = fsDriver({
    base: join(dataDir, 'session'),
  });

  storage.mount('session', sessionStorage);
});
