import { Module } from "@nestjs/common";
import { MenuController } from "./menu.controller.js";
import { MenuService } from "./menu.service.js";
import { MenuRepository } from "./menu.repository.js";
import { RestaurantModule } from "../restaurant/restaurant.module.js";

@Module({
    controllers: [MenuController],
    providers: [MenuService, MenuRepository],
    imports: [RestaurantModule]
})

export class MenuModule {}