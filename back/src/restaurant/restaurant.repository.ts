import { Injectable } from "@nestjs/common";
import { Restaurant } from "./entities/restaurant.entity.js";
import { CreateRestaurantDto } from "./dto/create-restaurant.input.js";
import generateId from "../utils/generate-id.js";

@Injectable()
export class RestaurantRepository {
    private readonly restaurants: Restaurant[] = [];

    create(restaurantDto: CreateRestaurantDto) {
        const restaurant = new Restaurant(generateId(), restaurantDto.name)
        this.restaurants.push(restaurant);
        return true;
    }

    findAll() {
        return this.restaurants
    }

    findOne(id: string) {
        return this.restaurants.find((r) => r.id === id)
    }
}