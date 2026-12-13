import { MenuItem } from "../../menu/entities/menu-item.entity.js";
import { Menu } from "../../menu/entities/menu.entity.js";

export class Restaurant {
    constructor(
        public readonly id: string,
        public name: string,
        public menu: Menu = new Menu(),
    ) {}

    addItem(item: MenuItem) {
        this.menu.items.push(item)
    }
}