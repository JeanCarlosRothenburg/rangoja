import { Body, Controller, Param, Post } from "@nestjs/common";
import { MenuService } from "./menu.service.js";
import { CreateMenuItemDto } from "./dto/create-menu-item.input.js";

@Controller('restaurant/:restaurantId/menu')
export class MenuController {
    constructor(private readonly menuService: MenuService) {}

    @Post('items')
    addItem(@Param('restaurantId') restaurantId: string, @Body() createMenuItemDto: CreateMenuItemDto) {
        return this.menuService.addItem(restaurantId, createMenuItemDto)
    }
}