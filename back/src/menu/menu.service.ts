import { Injectable } from "@nestjs/common";
import { MenuItem } from "./entities/menu-item.entity.js";
import { MenuRepository } from "./menu.repository.js";
import generateId from "../utils/generate-id.js";
import { CreateMenuItemDto } from "./dto/create-menu-item.input.js";
import { centavos } from "../common/centavos.js";

@Injectable()
export class MenuService {
    constructor(private readonly menuRepository: MenuRepository) {}

    addItem(restaurandId: string, createMenuItemDto: CreateMenuItemDto) {
        createMenuItemDto.price = centavos(createMenuItemDto.price)
        const item = Object.assign(new MenuItem(), {...createMenuItemDto, id: generateId()});
        return this.menuRepository.addItem(restaurandId, item);
    }
}