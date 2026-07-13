import { useEffect, useState } from "react";
import Question from "./Question";

interface Questao {
    id: number;
    pergunta: string;
    tipo: number;
}

export default function Main() {

    const [indexAtual, setIndexAtual] = useState(0);

    const [bancoQuestoes, setBancoQuestoes] = useState<Questao[]>([]);

    useEffect(() => {
        async function carregarQuestoes() {
            try {
                const resposta = await fetch(
                    "https://mediumspringgreen-mandrill-183827.hostingersite.com/api/listar.php"
                );

                const dados = await resposta.json();

                setBancoQuestoes(dados);
            } catch (erro) {
                console.error("Erro ao buscar questões:", erro);
            }
        }

        carregarQuestoes();
    }, []);

    const questaoAtual = bancoQuestoes[indexAtual];

    console.log(questaoAtual)


    const tamanhoQuest = +bancoQuestoes.length

    return (
        <main className="flex flex-1 flex-col py-20 items-center bg-white">
            {questaoAtual && (
                    <Question
                        key={questaoAtual.id}
                        question={questaoAtual.pergunta}
                        tipo={questaoAtual.tipo}
                        tamanhoQuest={+tamanhoQuest}
                        indexAtual={+indexAtual}
                        setIndexAtual={setIndexAtual}
                    />
            )}
        </main>
    )
}