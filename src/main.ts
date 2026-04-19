import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: true });
  // app.setGlobalPrefix('api');
  const port = process.env.PORT || 4000;
  app.use(
    cors({
      origin: ['http://localhost:3000', 'http://ProdShit'],
      credentials: true,
    }),
  );
  await app.listen(port);
  //   console.log(`
  //  _______  _______  _        _      ___           _______
  // (  ____ \\(  ___  )( \\      ( \\    /   )|\\     /|(  ___  )|\\     /|
  // | (    \\/| (   ) || (      | (   / /) |( \\   / )| (   ) || )   ( |
  // | |      | (___) || |      | |  / (_) (_\\ (_) / | |   | || |   | |
  // | |      |  ___  || |      | | (____   _)\\   /  | |   | || |   | |
  // | |      | (   ) || |      | |      ) (   ) (   | |   | || |   | |
  // | (____/\\| )   ( || (____/\\| (____/\\| |   | |   | (___) || (___) |
  // (_______/|/     \\|(_______/(_______/(_)   \\_/   (_______)(_______)

  // `);
  console.log(`🧨 Server running on http://localhost:${port} 🧨`);
}
bootstrap();
