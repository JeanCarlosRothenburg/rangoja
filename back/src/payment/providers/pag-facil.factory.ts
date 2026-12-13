import { Centavos, centavos } from "../../common/centavos.js";
import generateId from "../../utils/generate-id.js";
import { Order } from "../../order/entities/order.entity.js";
import { FraudValidator } from "../interface/fraud-validator.interface.js";
import { PaymentProcessor } from "../interface/payment-processor.interface.js";
import { PaymentProviderFactory } from "../interface/payment-provider-factory.interface.js";
import { ReceiptGenerator } from "../interface/receipt-generator.interface.js";

class PagFacilPaymentProcessor implements PaymentProcessor {
    process(amount: Centavos): string {
        return `PF-${amount}-${generateId()}`
    }
}

class PagFacilReceiptGenerator implements ReceiptGenerator {
    generate(order: Order, transactionId: string): string {
        return `PagFácil | Pedido ${order.id} | Valor R$ ${(order.total / 100).toFixed(2).replace(".", ",")} | Transação ${transactionId}`
    }
}

class PagFacilFraudValidator implements FraudValidator {
    validate(order: Order): boolean {
        return order.total <= centavos(500)
    }
}

export class PagFacilFactory implements PaymentProviderFactory {
    createPaymentProcessor(): PaymentProcessor {
        return new PagFacilPaymentProcessor()
    }

    createReceiptGenerator(): ReceiptGenerator {
        return new PagFacilReceiptGenerator()
    }

    createFraudValidator(): FraudValidator {
        return new PagFacilFraudValidator()
    }
}
