// entry file for express
// express related logic
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';

import { configCors } from './config/cors.config';
import { swaggerSpec, swaggerUiOptions } from './config/swagger.config';
import { NotFound } from './middlewares/notFound.middleware';
import { errorHandler } from './middlewares/errorhandler.middleware';
import { apiRouter } from './routes';

export function createApp() {
  const app = express();

  app.use(configCors());
  app.use(helmet());
  app.use(cookieParser());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get('/openapi.json', (_req, res) => {
    res.json(swaggerSpec);
  });

  app.use(
    '/docs',
    (_req: Request, res: Response, next: NextFunction) => {
      res.removeHeader('Content-Security-Policy');
      next();
    },
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, swaggerUiOptions)
  );

  app.use('/api', apiRouter);

  app.use(NotFound);
  app.use(errorHandler);

  return app;
}
