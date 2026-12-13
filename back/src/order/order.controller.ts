import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { OrderService } from "./order.service.js";
import { CreateOrderDto } from "./dto/create-order.input.js";
import { PayOrderDto } from "./dto/pay-order.input.js";

@Controller('order')
export class OrderController {
    constructor(private readonly orderService: OrderService) {}

    @Get()
    findAll() {
        return this.orderService.findAll()
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.orderService.findOne(id)
    }

    @Post()
    create(@Body() createOrderDto: CreateOrderDto) {
        return this.orderService.create(createOrderDto)
    }

    @Post(':id/payment')
    pay(@Param('id') id: string, @Body() payOrderDto: PayOrderDto) {
        return this.orderService.pay(id, payOrderDto)
    }
}
