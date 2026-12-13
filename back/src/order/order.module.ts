import { Module } from "@nestjs/common";
import { OrderController } from "./order.controller.js";
import { OrderService } from "./order.service.js";
import { OrderRepository } from "./order.repository.js";
import { RestaurantModule } from "../restaurant/restaurant.module.js";
import { CommonModule } from "../common/common.module.js";

@Module({
    controllers: [OrderController],
    providers: [OrderService, OrderRepository],
    imports: [RestaurantModule, CommonModule]
})
export class OrderModule {}
