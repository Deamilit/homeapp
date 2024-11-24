import { createLogger, format, type Logger } from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';

export default defineNitroPlugin((nitroApp) => {
  const { logsDir } = useRuntimeConfig();

  const logger = createLogger({
    level: 'info',
    format: format.combine(
      format.timestamp(),
      format.json()
    ),
    transports: [
      new DailyRotateFile({
        dirname: logsDir,
        filename: '%DATE%.log',
        datePattern: 'YYYY-MM-DD',
        maxSize: '20m',
      }),
    ],
  });

  type Meta = {
    status: number;
    username?: string;
  };

  nitroApp.hooks.hook('error', async (error, { event }) => {
    const user =
      event !== undefined ? await getUserBySession(event) : undefined;

    const meta: Meta = { status: 500 };
    if (user !== undefined) {
      meta.username = user.username;
    }
    logger.log('error', error.message, meta);
  });

  nitroApp.hooks.hook('afterResponse', async (event) => {
    const status = event.node.res.statusCode;
    if (status >= 200 && status < 300) return;

    const message = event.node.res.statusMessage;
    const logLevel =
      status >= 400 && status < 500
        ? 'warn'
        : status >= 500 && status < 600
        ? 'error'
        : 'info';

    const user = await getUserBySession(event);

    const meta: Meta = { status };
    if (user !== undefined) {
      meta.username = user.username;
    }

    logger.log(logLevel, message, meta);
  });
});
