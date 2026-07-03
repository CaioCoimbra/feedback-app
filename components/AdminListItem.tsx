import { IconDelete, IconDots, IconEdit } from "./icons";

interface Questao {
    id: number;
    pergunta: string;
    tipo: number;
}

interface AdminListItemProps {
    setAbrirModal: (valor: [boolean, string, number?]) => void;
    questao: Questao;
}

const Tipos: Record<number, string> = {
    1: "Boolean",
    2: "Escala de 1 a 5",
    3: "Escala de 1 a 10"
};

export default function AdminListItem(props: AdminListItemProps) {

    const tipoTexto = Tipos[props.questao.tipo] || "Desconhecido";

    function abrirModal() {
        props.setAbrirModal([true, "Editar", +props.questao.id])
    }

    function apagarModal() {
        props.setAbrirModal([true, "Apagar", +props.questao.id])
    }

    function buttonUd(nome: string, icon: any, funcao?: () => void) {
        return <span onClick={funcao} className="flex gap-2 cursor-pointer hover:bg-slate-200 px-3 py-2 rounded-lg">{icon}{nome}</span>
    }

    return (
        <li className="relative flex bg-slate-100 rounded-lg h-fit md:h-60 w-[95%] md:w-200 py-5 items-center transition-transform duration-200 [&:has(.icone-arrastar:hover)]:scale-105">
            <span className="icone-arrastar flex justify-center items-center cursor-grab h-full w-10">{IconDots}</span>
            <hr className="flex bg-zinc-400 h-full w-[.5]" />
            <div className="flex flex-col flex-1 h-full px-5 justify-between">
                <span className="absolute flex right-5 opacity-30 text-[12px]">id: {props.questao.id}</span>
                <div>
                    <h3 className="text-xl"><strong>Pergunta:</strong></h3>
                    <h3 className="text-xl">{props.questao.pergunta}</h3>
                </div>
                <h4 className="text-lg"><strong>Tipo:</strong> {tipoTexto}</h4>
                <div className="flex justify-between">
                    {buttonUd("Editar", IconEdit, abrirModal)}
                    {buttonUd("Apagar", IconDelete, apagarModal)}
                </div>
            </div>
        </li>
    )
}