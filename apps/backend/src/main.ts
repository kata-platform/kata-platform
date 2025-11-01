import { NestFactory } from '@nestjs/core';

import { backendEnv } from '@kata/env/backend';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS for mobile app
  app.enableCors({
    origin: true, // Allow all origins in development
    credentials: true,
  });

  await app.listen(backendEnv.PORT);
  console.log(`🚀 Server is running on http://localhost:${backendEnv.PORT}`);
  console.log(`📦 Environment: ${backendEnv.NODE_ENV}`);
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
