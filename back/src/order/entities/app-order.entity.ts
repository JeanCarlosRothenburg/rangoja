import { OrderChannel } from "../enum/order-channel.enum.js";
import { Order } from "./order.entity.js";

export class AppOrder extends Order {
    readonly channel = OrderChannel.APP
    readonly delivery = true

    constructor(public address: string, public distanceKm: number) {
        super()
    }
}
