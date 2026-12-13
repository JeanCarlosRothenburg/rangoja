import { Order } from "../../order/entities/order.entity.js";

export interface ReceiptGenerator {
    generate(order: Order, transactionId: string): string
}
