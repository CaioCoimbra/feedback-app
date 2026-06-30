import { Dispatch, SetStateAction } from 'react';
import { ReactNode, useState } from "react"
import { IconeConfig, IconeArrow } from "../components/icons/index";
import { useRouter } from 'next/router';

interface DeveloperToolsProps {
    setIsBoolean: Dispatch<SetStateAction<boolean>>;
    setIsUltimo: Dispatch<SetStateAction<boolean>>;
    setEnviarDados: Dispatch<SetStateAction<any[]>>;
    setQuestao: Dispatch<SetStateAction<string>>;
}

export default function DeveloperTools(props: DeveloperToolsProps) {

    const [ativado, setAtivado] = useState(true)
    const [reps, setReps] = useState(5)
    const [st, setSt] = useState(1)

    const [ativos, setAtivos] = useState({
        boolean: false,
        ultimo: false
    })

    function ativar() {
        setAtivado(!ativado)
    }

    function transformarEmBoolean() {
        setAtivos(prev => ({
            ...prev,
            boolean: !prev.boolean
        }));

        props.setIsBoolean(prev => !prev);
    }

    function transformarEmUltimo() {
        setAtivos(prev => ({
            ...prev,
            ultimo: !prev.ultimo
        }));

        props.setIsUltimo(prev => !prev);
    }

    function tool(titulo: string, conteudo: ReactNode, inline = true) {
        return (
            <>
                <li className={`flex ${inline ? "" : "flex-col items-start gap-3"} items-center justify-between py-4`}>
                    <p>{titulo}</p>
                    <div className={`flex ${inline ? "" : "min-w-full"} justify-end max-w-1/2`}>
                        {conteudo}
                    </div>
                </li> <hr className="text-zinc-900 w-full my-2" />
            </>
        )
    }

    function buttonTool(titulo: string, funcao: () => void, ativo: boolean) {

        const botao = (
            <button onClick={funcao} className={`flex justify-center items-center bg-white w-5 h-5 rounded-full cursor-pointer`}>
                <span className={`${ativo ? "bg-green-900" : "bg-white"} flex h-4 w-4 rounded-full`} />
            </button>
        )

        return (
            <>
                {tool(titulo, botao)}
            </>
        )
    }

    function enviarDados(reps: number, st: number) {
        props.setEnviarDados([reps, st]);
    }

    function rangeInputTool(titulo: string, funcaoEnviar: (reps: number, st: number) => void) {

        function Input(titulo: string, set: (val: number) => void, inicial: number) {
            const [value, setValue] = useState(inicial)

            return (
                <span className="flex flex-col items-center justify-center gap-1.5">
                    <input
                        onChange={e => {
                            const num = Number(e.target.value);
                            setValue(num);
                            set(num);
                        }}
                        className="bg-zinc-700 w-9 h-10 text-center text-3xl"
                        maxLength={2}
                        type="text"
                        value={value}
                        required
                    />
                    <label className="text-xs">{titulo}</label>
                </span>
            )
        }

        const range = (
            <div className="flex items-center justify-end w-full gap-2.5 md:gap-5">
                {Input("Repetições", setReps, 5)}
                {Input("Começa", setSt, 1)}
                <button onClick={() => funcaoEnviar(reps, st)} className="flex items-center justify-center bg-white text-black h-5 w-5 rounded-full cursor-pointer">{IconeArrow}</button>
            </div>
        )

        return (
            <>
                {tool(titulo, range)}
            </>
        )
    }

    function enviarTexto(texto: string) {
        props.setQuestao(texto)
    }

    function textInputTool(titulo: string) {

        const [value, setValue] = useState("")

        const conteudo = (
            <div className='flex items-center justify-between w-full'>
                <input
                    className='bg-zinc-700 pl-2 w-[90%] rounded-md text-l'
                    onChange={e => setValue(e.target.value)}
                    value={value}
                    minLength={1}
                    type="text"
                    required
                />
                <button onClick={() => enviarTexto(value)} className="flex items-center justify-center bg-white text-black h-5 w-5 rounded-full cursor-pointer">{IconeArrow}</button>
            </div>
        )

        return (
            <>
                {tool(titulo, conteudo, false)}
            </>
        )
    }

    function irAoAdmin(titulo: string) {
        const router = useRouter()

        const conteudo = (
            <button onClick={() => router.push("/admin")} className="cursor-pointer bg-white text-black px-3 py-2 rounded-lg hover:opacity-70">/admin</button>
        )

        return (
            <>
                <div>{tool(titulo, conteudo)}</div>
            </>
        )
    }

    return (
        <>
            <span className={`${ativado ? "hidden" : "flex"} transition flex-col fixed bottom-20 md:bottom-22 right-5 h-2/3 w-[90%] md:w-100 bg-zinc-900/93 rounded-2xl text-white px-4 py-5 overflow-auto`}>
                <h3 className='text-center'>DevTools</h3>
                <ul className="w-full">
                    {buttonTool("Transformar em Boolean", transformarEmBoolean, ativos.boolean)}
                    {buttonTool("Transformar em Último", transformarEmUltimo, ativos.ultimo)}
                    {rangeInputTool("Mudar o Range", enviarDados)}
                    {textInputTool("Mudar a Questão")}
                    {irAoAdmin("Ir ao Admin")}
                </ul>
            </span>
            <span onClick={ativar} className="flex justify-center items-center fixed bottom-3 md:bottom-5 right-5 bg-zinc-900 h-15 w-15 rounded-full cursor-pointer select-none">
                <span className="text-3xl text-white">{IconeConfig}</span>
            </span>
        </>
    )
}