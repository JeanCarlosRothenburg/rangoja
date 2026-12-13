import { MenuItemCategory } from "../enum/menu-item-category.enum.js";

export class MenuItem {
    id: string
    name: string
    description: string
    price: string
    category: MenuItemCategory
    preparationTime: number
}