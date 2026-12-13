import { CreateOrderDto } from "../dto/create-order.input.js";
import { Order } from "../entities/order.entity.js";
import { PhoneOrder } from "../entities/phone-order.entity.js";
import { OrderCreator } from "./order.creator.js";

export class PhoneOrderCreator extends OrderCreator {
    protected createOrder(createOrderDto: CreateOrderDto): Order {
        this.validateDelivery(createOrderDto)
        return new PhoneOrder(createOrderDto.address!, Number(createOrderDto.distanceKm))
    }
}
