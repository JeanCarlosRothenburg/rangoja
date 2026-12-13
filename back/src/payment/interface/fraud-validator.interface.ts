import { Order } from "../../order/entities/order.entity.js";

export interface FraudValidator {
    validate(order: Order): boolean
}
