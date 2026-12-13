import CrudLayout from "@/components/crud-layout"
import { List } from "@/components/organisms/list"

export default async function RestaurantList() {
    const res = await fetch('http://localhost:3001/restaurant')
    const restaurants = await res.json()
    return (
        <main>
            <CrudLayout title="Restaurantes" href='/restaurant/new' body={<List items={restaurants} hrefPath="/restaurant/"/>}/>
        </main>
    )
}