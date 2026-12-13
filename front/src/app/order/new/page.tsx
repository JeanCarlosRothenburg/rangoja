import Title from "@/components/atoms/title"
import { OrderForm } from "@/components/organisms/order-form"

export default async function NewOrderPage() {
    const res = await fetch('http://localhost:3001/restaurant')
    const restaurants = await res.json()
    return (
        <div className="flex flex-col gap-4 p-10">
            <Title text="Novo pedido" />
            <OrderForm restaurants={restaurants} />
        </div>
    )
}
