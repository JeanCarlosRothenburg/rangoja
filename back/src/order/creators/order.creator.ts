import { BadRequestException } from "@nestjs/common";
import { PlatformConfig } from "../../common/platform-config.js";
import { percentual, somar } from "../../common/centavos.js";
import { CreateOrderDto } from "../dto/create-order.input.js";
import { Order } from "../entities/order.entity.js";
import { OrderItem } from "../entities/order-item.entity.js";

export abstract class OrderCreator {
    constructor(protected readonly platformConfig: PlatformConfig) {}

    protected abstract createOrder(createOrderDto: CreateOrderDto): Order

    create(createOrderDto: CreateOrderDto, items: OrderItem[]): Order {
        const order = this.createOrder(createOrderDto)
        order.id = this.platformConfig.nextOrderId()
        order.restaurantId = createOrderDto.restaurantId
        order.items = items
        order.subtotal = somar(...items.map((i) => i.total))
        order.serviceFee = percentual(order.subtotal, this.platformConfig.serviceFeePercent)
        order.total = somar(order.subtotal, order.serviceFee, order.channelFee)
        return order
    }

    protected validateDelivery(createOrderDto: CreateOrderDto) {
        if (!createOrderDto.address) throw new BadRequestException('Endereço obrigatório para entrega')
        if (Number(createOrderDto.distanceKm) > this.platformConfig.maxDeliveryRadiusKm) throw new BadRequestException('Endereço fora do raio de entrega')
    }
}
