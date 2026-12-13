import CrudLayout from "@/components/crud-layout"
import { List } from "@/components/organisms/list"
import { formatCurrency } from "@/lib/format-currency"
import { channelLabels } from "@/lib/order-channel"

type Order = {
    id: string,
    channel: string,
    total: number
}

export default async function OrderList() {
    const res = await fetch('http://localhost:3001/order')
    const orders: Order[] = await res.json()
    const items = orders.map((o) => ({...o, name: `${o.id} - ${channelLabels[o.channel]}`}))
    return (
        <main>
            <CrudLayout title="Pedidos" href="/order/new" body={<List items={items} hrefPath="/order/" buttonLabel="Ver" renderInfo={(item) => <span className="font-semibold">{formatCurrency(item.total)}</span>}/>}/>
        </main>
    )
}
