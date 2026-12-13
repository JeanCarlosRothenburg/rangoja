import { Centavos } from "../../common/centavos.js";

export class OrderItem {
    constructor(
        public menuItemId: string,
        public name: string,
        public price: Centavos,
        public quantity: number,
        public total: Centavos,
    ) {}
}
