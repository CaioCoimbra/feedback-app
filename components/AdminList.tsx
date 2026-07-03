import { useEffect, useState } from "react";
import AdminListItem from "./AdminListItem";
import Button from "./Button";
import ModalAdminItem from "./ModalAdminItem";

interface Questao {
    id: number;
    pergunta: string;
    tipo: number;
}

export default function AdminList() {

    const [bancoQuestoes, setBancoQuestoes] = useState<Questao[]>([]);
    const [abrirModal, setAbrirModal] = useState<[boolean, string, number?]>([false, ""]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        async function carregarQuestoes() {
            try {
                setCarregando(true)
                const resposta = await fetch(
                    "https://mediumspringgreen-mandrill-183827.hostingersite.com/api/listar.php"
                );

                const dados: Questao[] = await resposta.json();

                setBancoQuestoes(dados);
            } catch (erro) {
                console.error("Erro ao buscar questões:", erro);
            } finally {
                setCarregando(false);
            }
        }

        carregarQuestoes();
    }, []);

    return (
        <>
            <h2 className="text-3xl font-semibold">
                {carregando ? "Carregando..." : `${bancoQuestoes.length} Questões`}
            </h2>
            <ul className="flex flex-col gap-5 px-5">
                {bancoQuestoes.map((questao) => (
                    <AdminListItem
                        key={questao.id}
                        questao={questao}
                        setAbrirModal={setAbrirModal}
                    />
                ))}
            </ul>
            <Button anyActive texto="Adicionar" onClick={() => setAbrirModal([true, "Criar"])} />
            <ModalAdminItem abrirModal={abrirModal} setAbrirModal={setAbrirModal} modalTitle={abrirModal[1]} />
        </>
    )
}