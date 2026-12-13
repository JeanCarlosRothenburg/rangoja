import Title from "@/components/atoms/title"
import Button from "@/components/molecules/button"

export default function Home() {
    return (
        <main className="flex flex-col gap-4 p-10">
            <Title text="RangoJá" />
            <div className="flex gap-4">
                <Button href="/restaurant" label="Restaurantes" />
                <Button href="/order" label="Pedidos" />
                <Button href="/config" label="Configurações" />
            </div>
        </main>
    )
}
