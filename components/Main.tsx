import { useState } from "react";
import DeveloperTools from "./DeveloperTools";
import Question from "./Question";

export default function Main() {

    const [isBoolean, setIsBoolean] = useState(false)
    const [isUltimo, setIsUltimo] = useState(false)
    const [enviarDados, setEnviarDados] = useState([5, 1])
    const [questao, setQuestao] = useState("Qual nota você dá para o nosso atendimento?")

    return (
        <main className="flex flex-1 flex-col py-20 items-center bg-white">
            {isBoolean ? (
                <Question question={questao} boolean isUltimo={isUltimo} /> 
                ): (
                <Question question={questao} range={enviarDados} isUltimo={isUltimo} />
            )}
            <DeveloperTools  setIsBoolean={setIsBoolean} setIsUltimo={setIsUltimo} setEnviarDados={setEnviarDados} setQuestao={setQuestao} />
        </main>
    )
}