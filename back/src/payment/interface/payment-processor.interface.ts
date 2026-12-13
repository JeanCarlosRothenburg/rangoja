import { Centavos } from "../../common/centavos.js";

export interface PaymentProcessor {
    process(amount: Centavos): string
}
