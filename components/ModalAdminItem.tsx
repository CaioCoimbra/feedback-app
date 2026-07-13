import { useState } from "react";
import Button from "./Button"

interface PropsModelAdminItem {
    abrirModal: [boolean, string, number?],
    modalTitle: string,
    setAbrirModal: (valor: [boolean, string]) => void;
}

export default function ModelAdminItem(props: PropsModelAdminItem) {

    const id = props.abrirModal[2]

    const [pergunta, setPergunta] = useState("");
    
    const [tipo, setTipo] = useState(1);

    const divInputStyle = "flex items-center justify-between text-2xl gap-10"

    const deveApagar = props.modalTitle === "Apagar";

    function fecharModal() {
        props.setAbrirModal([false, ""])
    }

    async function salvar() {

        let url = "";

        switch (props.modalTitle) {

            case "Criar":
                url = "/api/inserir.php";
                break;

            case "Editar":
                url = "/api/editar.php";
                break;

            case "Apagar":
                url = "/api/excluir.php";
                break;
        }

        const body =
            props.modalTitle === "Apagar"
                ? { id }
                : { id, pergunta, tipo };

        const resposta = await fetch(
            `https://mediumspringgreen-mandrill-183827.hostingersite.com${url}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            }
        );

        const dados = await resposta.json();

        if (dados.sucesso) {
            fecharModal();
        }
    }

    return (
        <div className={`${props.abrirModal[0] ? 'flex' : 'hidden'} flex-col fixed top-0 bg-zinc-500/50 h-screen w-screen justify-center items-center`}>
            <div className={`flex flex-col bg-white ${deveApagar ? 'h-52' : 'h-100'} w-[95%] md:w-150 rounded-2xl px-5 py-4 justify-between`}>
                <div className="relative flex flex-col w-full">
                    <span className="flex justify-end cursor-pointer select-none" onClick={fecharModal}>X</span>
                    <h3 className="text-3xl font-semibold">{props.modalTitle} Item</h3>
                    <span className="absolute flex left-0 opacity-30 text-[12px]">id: {id}</span>
                </div>

                {!deveApagar ? (
                    <>
                        <div className={`${divInputStyle} flex-col md:flex-row items-start gap-5!`}>
                            <label htmlFor="">Pergunta</label>
                            <input
                                value={pergunta}
                                onChange={(e) => setPergunta(e.target.value)}
                                className="bg-slate-100 px-3 py-2 rounded-lg text-lg flex-1 w-full" type="text"
                            />
                        </div>
                        <div className={divInputStyle}>
                            <label htmlFor="">Tipo</label>
                            <select
                                value={tipo}
                                onChange={(e) => setTipo(Number(e.target.value))}
                                className="text-lg bg-slate-100 rounded-lg px-3 py-2"
                            >
                                <option value={1}>Booleano</option>
                                <option value={2}>Escala de 1x5</option>
                                <option value={3}>Escala de 1x10</option>
                            </select>
                        </div>
                    </>
                ) : (
                    <>
                    </>
                )}

                <Button Active texto={props.modalTitle} onClick={salvar} />
            </div>
        </div>
    )
}
