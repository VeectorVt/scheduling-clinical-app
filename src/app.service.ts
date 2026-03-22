import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getTeste(): string {
    return 'Teste';
  }

  postMessage(message: string): string {
    console.log('Received message:', message);
    return 'Message received';
  }
}
