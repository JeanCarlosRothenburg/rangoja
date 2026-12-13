'use client'
import { useState } from "react"

type Tab = {
    id: string,
    label: string,
    content: React.ReactNode
}

export default function Tab({tabs}: {tabs: Tab[]}) {
    const [active, setActive] = useState(tabs[0]?.id)
    return (
        <div className="flex flex-col flex-1 min-h-0">
            <div role="tablist" className="flex gap-2 mx-10 mt-2">
                {tabs.map((t) => (
                    <button key={t.id} role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)}
                        className={`px-4 py-2 font-semibold border-b-2 ${active === t.id ? "border-blue-400" : "border-transparent text-gray-400"}`}>
                        {t.label}
                    </button>
                ))}
            </div>
            <div className="flex flex-col flex-1 min-h-0 *:mt-2">{tabs.find((t) => t.id === active)?.content}</div>
        </div>
    )
}