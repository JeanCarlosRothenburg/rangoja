import { Centavos, centavos } from "../../common/centavos.js";
import generateId from "../../utils/generate-id.js";
import { Order } from "../../order/entities/order.entity.js";
import { FraudValidator } from "../interface/fraud-validator.interface.js";
import { PaymentProcessor } from "../interface/payment-processor.interface.js";
import { PaymentProviderFactory } from "../interface/payment-provider-factory.interface.js";
import { ReceiptGenerator } from "../interface/receipt-generator.interface.js";

class BancoDoValePaymentProcessor implements PaymentProcessor {
    process(amount: Centavos): string {
        return `BV-${amount}-${generateId()}`
    }
}

class BancoDoValeReceiptGenerator implements ReceiptGenerator {
    generate(order: Order, transactionId: string): string {
        return `Banco do Vale - Comprovante de pagamento\nPedido: ${order.id}\nValor: R$ ${(order.total / 100).toFixed(2).replace(".", ",")}\nAutenticação: ${transactionId}`
    }
}

class BancoDoValeFraudValidator implements FraudValidator {
    validate(order: Order): boolean {
        return order.total <= centavos(1000)
    }
}

export class BancoDoValeFactory implements PaymentProviderFactory {
    createPaymentProcessor(): PaymentProcessor {
        return new BancoDoValePaymentProcessor()
    }

    createReceiptGenerator(): ReceiptGenerator {
        return new BancoDoValeReceiptGenerator()
    }

    createFraudValidator(): FraudValidator {
        return new BancoDoValeFraudValidator()
    }
}
