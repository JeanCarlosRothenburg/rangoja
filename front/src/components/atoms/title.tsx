type TitleProps = {
    text: string
}

export default function Title({text}: TitleProps) {
    return <h1 className="font-bold text-3xl">{text}</h1>
}