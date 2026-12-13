import { Body, Controller, Param, Post } from "@nestjs/common";
import { MenuItem } from "./entities/menu-item.entity.js";
import { MenuService } from "./menu.service.js";

@Controller('restaurant/:restaurantId/menu')
export class MenuController {
    constructor(private readonly menuService: MenuService) {}

    @Post('items')
    addItem(@Param('restaurantId') restaurantId: string, @Body() dto: Omit<MenuItem, 'id'>) {
        return this.menuService.addItem(restaurantId, dto)
    }
}