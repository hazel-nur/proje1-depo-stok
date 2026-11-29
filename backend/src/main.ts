import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupApp, setupSwagger } from './setup-app';
import { initSentry } from './shared/sentry';

async function bootstrap() {
  await initSentry(); // SENTRY_DSN yoksa hiçbir şey yapmaz
  const app = await NestFactory.create(AppModule);
  setupApp(app);
  setupSwagger(app);

  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
  console.log(`API http://localhost:${port}  |  Swagger http://localhost:${port}/api`);
}
bootstrap();
