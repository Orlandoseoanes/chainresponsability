import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger, ValidationPipe } from '@nestjs/common';
import morgan from 'morgan';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:3000', // Frontend
  });

  const config = new DocumentBuilder()
    .setTitle('CHAINRESPONSABILITY-API')
    .setDescription(
      'Esta es la documentación técnica del backend del proyecto CHAINRESPONSABILITY',
    )
    .setVersion('1.0')
    .build();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);

  await app.listen(`${process.env.PORT}`);
  Logger.log(`Swagger is running on: ${await app.getUrl()}/api/docs`);
}
bootstrap();
