import Link from "next/link"

type ButtonProps = {
    label: string,
    href?: string
    onClick?: () => void
    disabled?: boolean
}

export default function Button({label, href, onClick, disabled}: ButtonProps) {
    const style = 'bg-blue-400 size-fit p-3 rounded-xl'
    if (href) return <Link className={style} href={href}>{label}</Link>
    return <button className={style} onClick={onClick} disabled={disabled}>{label}</button>
}