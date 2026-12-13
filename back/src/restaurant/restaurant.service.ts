import { Injectable } from "@nestjs/common";
import { Restaurant } from "./interface/restaurant.interface.js";
import { RestaurantRepository } from "./restaurant.repository.js";

@Injectable()
export class RestaurantService {
    constructor(private restaurantRepository: RestaurantRepository) {}

    create(restaurant: Restaurant) {
        return this.restaurantRepository.create(restaurant);
    }
}