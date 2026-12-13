import Link from "next/link"

const links = [
    { href: '/restaurant', label: 'Restaurantes' },
    { href: '/order', label: 'Pedidos' },
    { href: '/config', label: 'Configurações' },
]

export default function Sidebar() {
    return (
        <nav className="flex flex-col gap-2 w-48 shrink-0 p-5 border-r border-gray-600">
            <Link href="/" className="font-bold text-xl mb-4">RangoJá</Link>
            {links.map((l) => (
                <Link key={l.href} href={l.href} className="p-2 rounded hover:bg-gray-500/20">{l.label}</Link>
            ))}
        </nav>
    )
}
