import Title from "@/components/atoms/title"
import { ConfigForm } from "@/components/organisms/config-form"

export default async function ConfigPage() {
    const res = await fetch('http://localhost:3001/config')
    const config = await res.json()
    return (
        <div className="flex flex-col gap-4 p-10">
            <Title text="Configurações" />
            <ConfigForm config={config} />
        </div>
    )
}
