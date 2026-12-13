import { Injectable } from "@nestjs/common";
import { Order } from "./entities/order.entity.js";

@Injectable()
export class OrderRepository {
    private readonly orders: Order[] = [];

    create(order: Order) {
        this.orders.push(order);
        return order;
    }

    findAll() {
        return this.orders
    }

    findOne(id: string) {
        return this.orders.find((o) => o.id === id)
    }
}
