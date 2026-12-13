import { CounterOrder } from "../entities/counter-order.entity.js";
import { Order } from "../entities/order.entity.js";
import { OrderCreator } from "./order.creator.js";

export class CounterOrderCreator extends OrderCreator {
    protected createOrder(): Order {
        return new CounterOrder()
    }
}
