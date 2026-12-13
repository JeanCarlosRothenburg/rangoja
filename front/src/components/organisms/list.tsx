import Button from "../molecules/button"
import EmptyState from "../molecules/empty-state"
type ListItem = {
    id: string,
    name: string
}

type ListProps<T extends ListItem> = {
    items: T[],
    hrefPath: string,
    renderInfo?: (item: T) => React.ReactNode,
    buttonLabel?: string
}

export function List<T extends ListItem>({items, hrefPath, renderInfo, buttonLabel = 'Editar'}: ListProps<T>) {
    return <div className="flex flex-col flex-1 min-h-0 border border-gray-600 rounded-2xl m-10">
                <ul className="flex-1 overflow-y-auto">
                    {!Array.isArray(items) || items.length === 0 ? (<EmptyState label="Nenhum item encontrado"/>) : (items.map((v) => (
                        <li key={v.id} className="flex justify-between items-center px-5 py-5">
                            <span>{v.name}</span>
                            <div className="flex items-center gap-5">
                                {renderInfo?.(v)}
                                <Button href={`${hrefPath}${v.id}`} label={buttonLabel} />
                            </div>
                        </li>
                    )))}
                </ul>
           </div>
}