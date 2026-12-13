import { Centavos, centavos } from "../../common/centavos.js";
import { OrderChannel } from "../enum/order-channel.enum.js";
import { OrderItem } from "./order-item.entity.js";

export abstract class Order {
    id: string
    restaurantId: string
    items: OrderItem[]
    subtotal: Centavos
    serviceFee: Centavos
    channelFee: Centavos = centavos(0)
    total: Centavos
    receipt?: string
    abstract readonly channel: OrderChannel
    abstract readonly delivery: boolean
}
