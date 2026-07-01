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
    const [abrirModal, setAbrirModal] = useState<[boolean, string]>([false, ""]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    async function carregarQuestoes() {
        try {
            const response = await fetch('/api/questoes');
            
            if (!response.ok) {
                const textoErro = await response.text();
                console.error("Erro do Servidor (HTML):", textoErro);
                return;
            }

            const dados = await response.json();
            setBancoQuestoes(dados);
        } catch (error) {
            console.error("Erro na requisição:", error);
        } finally {
            setLoading(false);
        }
    }

    carregarQuestoes();
}, []);

    if (loading) {
        return <p className="text-center p-5">Carregando questões...</p>;
    }

    return (
        <>
            <h2 className="text-3xl font-semibold">{bancoQuestoes.length} Questões</h2>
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
            <ModalAdminItem abrirModal={abrirModal} setAbrirModal={setAbrirModal} modalTitle={abrirModal[1]}/>
        </>
    )
}