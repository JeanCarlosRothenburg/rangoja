import { Body, Controller, Post } from "@nestjs/common";
import { CreateRestaurantDto } from "./dto/create-restaurant.input.js";
import { RestaurantService } from "./restaurant.service.js";

@Controller('restaurant')
export class RestaurantController {
    constructor(private restaurantService: RestaurantService) {}
    
    @Post()
    create(@Body() createRestaurantDto: CreateRestaurantDto) {
        return this.restaurantService.create(createRestaurantDto);
    }
}