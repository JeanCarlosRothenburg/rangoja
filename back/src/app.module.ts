import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { RestaurantModule } from './restaurant/restaurant.module.js';
import { MenuModule } from './menu/menu.module.js';
import { OrderModule } from './order/order.module.js';
import { CommonModule } from './common/common.module.js';

@Module({
  imports: [RestaurantModule, MenuModule, OrderModule, CommonModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
