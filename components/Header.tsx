import Logo from "./Logo";

export default function Header() {
    return (
        <header className="flex items-center justify-center h-20 px-5 text-white">
            <div className="flex items-center justify-between w-full xl:w-3/4">
                <Logo />
                <h2 className="text-sm">Pesquisa de Satisfação do Cliente</h2>
            </div>
        </header>
    )
}