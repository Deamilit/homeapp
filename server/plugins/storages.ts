import { join } from 'node:path';
import fsDriver from 'unstorage/drivers/fs';

export default defineNitroPlugin(() => {
  const storage = useStorage();

  const { dataDir } = useRuntimeConfig();

  const clientBill = fsDriver({
    base: join(dataDir, 'client-bill'),
  });

  storage.mount('client-bill', clientBill);
});
