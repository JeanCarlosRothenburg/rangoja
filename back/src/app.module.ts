import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { RestaurantModule } from './restaurant/restaurant.module.js';
import { MenuModule } from './menu/menu.module.js';

@Module({
  imports: [RestaurantModule, MenuModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
