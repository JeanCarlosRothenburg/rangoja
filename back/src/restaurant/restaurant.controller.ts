import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { CreateRestaurantDto } from "./dto/create-restaurant.input.js";
import { RestaurantService } from "./restaurant.service.js";

@Controller('restaurant')
export class RestaurantController {
    constructor(private restaurantService: RestaurantService) {}

    @Get()
    findAll() {
        return this.restaurantService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.restaurantService.findOne(id)
    }

    @Post()
    create(@Body() createRestaurantDto: CreateRestaurantDto) {
        return this.restaurantService.create(createRestaurantDto);
    }
}