import { notFound } from "next/navigation"
import CrudLayout from "@/components/crud-layout"
import Tab from "@/components/molecules/tab"
import { List } from "@/components/organisms/list"
import { formatCurrency } from "@/lib/format-currency"

type MenuItem = {
    id: string,
    name: string,
    price: string
}

type RestaurantPageProps = {
    params: Promise<{id: string}>
}

export default async function RestaurantPage({params}: RestaurantPageProps) {
    const {id} = await params
    const res = await fetch(`http://localhost:3001/restaurant/${id}`)
    if (!res.ok) notFound()
    const restaurant = await res.json();
    return (
        <CrudLayout title={restaurant.name} href={`/restaurant/${id}/menu/new`} body={
            <Tab tabs={[{id: 'menu', label: 'Cardápio', content: <List<MenuItem> items={restaurant.menu.items} hrefPath={`/restaurant/${id}/menu/`} renderInfo={(item) => <span className="font-semibold">{formatCurrency(item.price)}</span>}/>}]} />}/>
    )
}
