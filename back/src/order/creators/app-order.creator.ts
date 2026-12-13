import { CreateOrderDto } from "../dto/create-order.input.js";
import { AppOrder } from "../entities/app-order.entity.js";
import { Order } from "../entities/order.entity.js";
import { OrderCreator } from "./order.creator.js";

export class AppOrderCreator extends OrderCreator {
    protected createOrder(createOrderDto: CreateOrderDto): Order {
        this.validateDelivery(createOrderDto)
        return new AppOrder(createOrderDto.address!, Number(createOrderDto.distanceKm))
    }
}
