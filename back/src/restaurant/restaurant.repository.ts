import { Injectable } from "@nestjs/common";
import { Restaurant } from "./interface/restaurant.interface.js";

@Injectable()
export class RestaurantRepository {
    private readonly restaurants: Restaurant[] = [];

    create(restaurant: Restaurant) {
        this.restaurants.push(restaurant);
        return true;
    }
}