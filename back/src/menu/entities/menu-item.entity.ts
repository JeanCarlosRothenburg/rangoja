import { Centavos } from "../../common/centavos.js";
import { MenuItemCategory } from "../enum/menu-item-category.enum.js";

export class MenuItem {
    id: string
    name: string
    description: string
    price: Centavos
    category: MenuItemCategory
    preparationTime: number
}