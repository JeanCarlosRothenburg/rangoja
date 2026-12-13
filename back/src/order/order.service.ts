import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { OrderRepository } from "./order.repository.js";
import { RestaurantService } from "../restaurant/restaurant.service.js";
import { PlatformConfig } from "../common/platform-config.js";
import { multiplicar } from "../common/centavos.js";
import { CreateOrderDto } from "./dto/create-order.input.js";
import { PayOrderDto } from "./dto/pay-order.input.js";
import { OrderItem } from "./entities/order-item.entity.js";
import { OrderChannel } from "./enum/order-channel.enum.js";
import { OrderCreator } from "./creators/order.creator.js";
import { AppOrderCreator } from "./creators/app-order.creator.js";
import { CounterOrderCreator } from "./creators/counter-order.creator.js";
import { PhoneOrderCreator } from "./creators/phone-order.creator.js";
import { PaymentProvider } from "../payment/enum/payment-provider.enum.js";
import { PaymentProviderFactory } from "../payment/interface/payment-provider-factory.interface.js";
import { PagFacilFactory } from "../payment/providers/pag-facil.factory.js";
import { BancoDoValeFactory } from "../payment/providers/banco-do-vale.factory.js";

@Injectable()
export class OrderService {
    private readonly creators: Record<OrderChannel, OrderCreator>
    private readonly paymentFactories: Record<PaymentProvider, PaymentProviderFactory> = {
        [PaymentProvider.PAG_FACIL]: new PagFacilFactory(),
        [PaymentProvider.BANCO_DO_VALE]: new BancoDoValeFactory(),
    }

    constructor(
        private readonly orderRepository: OrderRepository,
        private readonly restaurantService: RestaurantService,
        platformConfig: PlatformConfig,
    ) {
        this.creators = {
            [OrderChannel.APP]: new AppOrderCreator(platformConfig),
            [OrderChannel.COUNTER]: new CounterOrderCreator(platformConfig),
            [OrderChannel.PHONE]: new PhoneOrderCreator(platformConfig),
        }
    }

    create(createOrderDto: CreateOrderDto) {
        const restaurant = this.restaurantService.findOne(createOrderDto.restaurantId)
        if (!restaurant) throw new NotFoundException('Restaurante não encontrado')

        const creator = this.creators[createOrderDto.channel]
        if (!creator) throw new BadRequestException('Canal de venda inválido')

        if (!createOrderDto.items?.length) throw new BadRequestException('O pedido precisa ter ao menos um item')

        const items = createOrderDto.items.map((i) => {
            const menuItem = restaurant.menu.items.find((m) => m.id === i.menuItemId)
            if (!menuItem) throw new NotFoundException('Item do cardápio não encontrado')
            return new OrderItem(menuItem.id, menuItem.name, menuItem.price, i.quantity, multiplicar(menuItem.price, i.quantity))
        })

        return this.orderRepository.create(creator.create(createOrderDto, items))
    }

    findAll() {
        return this.orderRepository.findAll()
    }

    findOne(id: string) {
        const order = this.orderRepository.findOne(id)
        if (!order) throw new NotFoundException('Pedido não encontrado')
        return order
    }

    pay(id: string, payOrderDto: PayOrderDto) {
        const order = this.findOne(id)
        if (order.receipt) throw new BadRequestException('Pedido já foi pago')

        const factory = this.paymentFactories[payOrderDto.provider]
        if (!factory) throw new BadRequestException('Provedor de pagamento inválido')

        if (!factory.createFraudValidator().validate(order)) throw new BadRequestException('Pagamento recusado pelo antifraude')

        const transactionId = factory.createPaymentProcessor().process(order.total)
        order.receipt = factory.createReceiptGenerator().generate(order, transactionId)
        return order
    }
}
