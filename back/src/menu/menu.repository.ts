import { Injectable } from "@nestjs/common";
import { MenuItem } from "./entities/menu-item.entity.js";
import { RestaurantService } from "../restaurant/restaurant.service.js";

@Injectable()
export class MenuRepository {
    constructor(private readonly restaurantService: RestaurantService) {}

    addItem(restaurantId: string, item: MenuItem): MenuItem {
        const restaurant = this.restaurantService.findOne(restaurantId)
        restaurant?.menu.items.push(item)
        return item
    }
}