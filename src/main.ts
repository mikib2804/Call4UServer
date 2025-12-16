import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: true });
  const port = process.env.PORT || 4000;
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
