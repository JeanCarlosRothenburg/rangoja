import { FraudValidator } from "./fraud-validator.interface.js";
import { PaymentProcessor } from "./payment-processor.interface.js";
import { ReceiptGenerator } from "./receipt-generator.interface.js";

export interface PaymentProviderFactory {
    createPaymentProcessor(): PaymentProcessor
    createReceiptGenerator(): ReceiptGenerator
    createFraudValidator(): FraudValidator
}
