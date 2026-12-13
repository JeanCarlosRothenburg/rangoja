import Title from "./atoms/title"
import Button from "./molecules/button"

type CrudLayoutProps = {
    title: string,
    href: string,
    body: React.ReactNode
}

export default function CrudLayout({title, href, body}: CrudLayoutProps) {
    return (
        <section className="flex flex-col h-screen">
            <header className="flex justify-between items-center px-20 py-5">
                <Title text={title}/>
                <Button href={href} label="Adicionar"/>
            </header>
            <div className="flex flex-col flex-1 min-h-0">
                {body}
            </div>
        </section>
    )
}