import { IconDelete, IconDots, IconEdit } from "./icons";

interface AdminListItemProps {
    setAbrirModal: (valor: [boolean, string]) => void;
}

export default function AdminListItem(props: AdminListItemProps) {

    function abrirModal() {
        props.setAbrirModal([true, "Editar"])
    }

    function buttonUd(nome: string, icon: any, funcao?: () => void) {
        return <span onClick={funcao} className="flex gap-2 cursor-pointer hover:bg-slate-200 px-3 py-2 rounded-lg">{icon}{nome}</span>
    }

    return (
        <li className="flex bg-slate-100 rounded-lg h-50 py-5 items-center transition-transform duration-200 [&:has(.icone-arrastar:hover)]:scale-105">
            <span className="icone-arrastar flex justify-center items-center cursor-grab h-full w-10">{IconDots}</span>
            <hr className="flex bg-zinc-400 h-full w-[.5]" />
            <div className="flex flex-col h-full px-5 justify-between">
                <h3 className="text-xl">Qual nota você dá para o nosso atendimento?</h3>
                <h4 className="text-lg">Tipo: Boolean</h4>
                <div className="flex justify-between">
                    {buttonUd("Editar", IconEdit, abrirModal)}
                    {buttonUd("Apagar", IconDelete)}
                </div>
            </div>
        </li>
    )
}