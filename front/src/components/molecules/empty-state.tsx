type EmptyStateProps = {
    label: string
}

export default function EmptyState({label}: EmptyStateProps) {
    return <span className="flex justify-center items-center h-full">{label}</span>
}