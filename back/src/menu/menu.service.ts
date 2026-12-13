import { Injectable } from "@nestjs/common";
import { MenuItem } from "./entities/menu-item.entity.js";
import { MenuRepository } from "./menu.repository.js";
import generateId from "../utils/generate-id.js";

@Injectable()
export class MenuService {
    constructor(private readonly menuRepository: MenuRepository) {}

    addItem(restaurandId: string, dto: Omit<MenuItem, 'id'>) {
        const item = Object.assign(new MenuItem(), {...dto, id: generateId()});
        return this.menuRepository.addItem(restaurandId, item);
    }
}