import { OrderChannel } from "../enum/order-channel.enum.js";
import { Order } from "./order.entity.js";

export class CounterOrder extends Order {
    readonly channel = OrderChannel.COUNTER
    readonly delivery = false
}
