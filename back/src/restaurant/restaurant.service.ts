import { Injectable } from "@nestjs/common";
import { RestaurantRepository } from "./restaurant.repository.js";
import { CreateRestaurantDto } from "./dto/create-restaurant.input.js";

@Injectable()
export class RestaurantService {
    constructor(private restaurantRepository: RestaurantRepository) {}

    create(restaurant: CreateRestaurantDto) {
        return this.restaurantRepository.create(restaurant);
    }

    findAll() {
        return this.restaurantRepository.findAll()
    }

    findOne(id: string) {
        return this.restaurantRepository.findOne(id)
    }
}