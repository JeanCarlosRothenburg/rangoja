import { centavos } from "../../common/centavos.js";
import { OrderChannel } from "../enum/order-channel.enum.js";
import { Order } from "./order.entity.js";

export class PhoneOrder extends Order {
    readonly channel = OrderChannel.PHONE
    readonly delivery = true
    channelFee = centavos(2)

    constructor(public address: string, public distanceKm: number) {
        super()
    }
}
