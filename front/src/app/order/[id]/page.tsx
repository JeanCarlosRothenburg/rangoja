import { notFound } from "next/navigation"
import Title from "@/components/atoms/title"
import { PaymentForm } from "@/components/organisms/payment-form"
import { formatCurrency } from "@/lib/format-currency"
import { channelLabels } from "@/lib/order-channel"

type OrderItem = {
    menuItemId: string,
    name: string,
    quantity: number,
    total: number
}

type OrderPageProps = {
    params: Promise<{id: string}>
}

export default async function OrderPage({params}: OrderPageProps) {
    const {id} = await params
    const res = await fetch(`http://localhost:3001/order/${id}`)
    if (!res.ok) notFound()
    const order = await res.json()
    return (
        <div className="flex flex-col gap-4 p-10 max-w-md">
            <Title text={order.id} />
            <span>Canal: {channelLabels[order.channel]}</span>
            {order.delivery && <span>Entrega: {order.address} ({order.distanceKm} km)</span>}
            <ul className="border border-gray-600 rounded-2xl">
                {order.items.map((i: OrderItem) => (
                    <li key={i.menuItemId} className="flex justify-between px-5 py-3">
                        <span>{i.quantity}x {i.name}</span>
                        <span>{formatCurrency(i.total)}</span>
                    </li>
                ))}
            </ul>
            <span>Subtotal: {formatCurrency(order.subtotal)}</span>
            <span>Taxa de serviço: {formatCurrency(order.serviceFee)}</span>
            <span>Taxa do canal: {formatCurrency(order.channelFee)}</span>
            <span className="font-bold">Total: {formatCurrency(order.total)}</span>
            {order.receipt ? <pre className="border border-gray-600 rounded p-3 whitespace-pre-wrap">{order.receipt}</pre> : <PaymentForm orderId={order.id} />}
        </div>
    )
}
