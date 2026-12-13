import { OrderChannel } from "../enum/order-channel.enum.js"

export class CreateOrderDto {
    restaurantId: string
    channel: OrderChannel
    items: {menuItemId: string, quantity: number}[]
    address?: string
    distanceKm?: number
}
