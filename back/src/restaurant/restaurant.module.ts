import { Module } from "@nestjs/common";
import { RestaurantController } from "./restaurant.controller.js";
import { RestaurantService } from "./restaurant.service.js";
import { RestaurantRepository } from "./restaurant.repository.js";

@Module({
    controllers: [RestaurantController],
    providers: [RestaurantService, RestaurantRepository],
    exports: [RestaurantService]
})
export class RestaurantModule {}