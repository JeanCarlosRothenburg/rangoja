import Title from "@/components/atoms/title"
import { MenuItemForm } from "@/components/organisms/menu-item-form"

type NewMenuItemPageProps = {
    params: Promise<{id: string}>
}

export default async function NewMenuItemPage({params}: NewMenuItemPageProps) {
    const {id} = await params
    return (
        <div className="flex flex-col gap-4 p-10">
            <Title text="Adicionar item ao cardápio" />
            <MenuItemForm restaurantId={id} />
        </div>
    )
}
