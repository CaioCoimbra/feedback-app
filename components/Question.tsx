import { useState } from "react";
import Button from "./Button";
import Counter from "./Counter";
import QuestionRange from "./QuestionRange";
import { useRouter } from "next/router";

interface QuestionProps {
    question: string
    tamanhoQuest: number
    indexAtual: number
    tipo: number
    setIndexAtual: () => void
}

export default function Question(props: QuestionProps) {
    const isEnd = +props.indexAtual + 1 === +props.tamanhoQuest
    const isPrimeiraPergunta = props.indexAtual !== 0;

    const [anyActive, setAnyActive] = useState(false)
    const [, setProxima] = useState(false)
    const [, setAnterior] = useState(false)

    const handleQuestionStatus = (hasActiveItem: boolean) => {
        setAnyActive(hasActiveItem);
    };

    const router = useRouter()


    return (
        <div
            className={`flex flex-col w-full px-5 xl:w-3/4 gap-4 md:gap-10 transition-all ease-out`}>
            <Counter indexAtual={+props.indexAtual} tamanhoQuest={+props.tamanhoQuest} />
            <div className="flex flex-col items-center gap-4 md:gap-8">
                <h2 className="text-3xl md:text-5xl">{props.question}</h2>

                <QuestionRange tipo={+props.tipo} anyActive={handleQuestionStatus} />

            </div>
            <div className="flex w-full justify-between">
                {isEnd ? (
                    <div className="w-full">
                        <div className="flex justify-between w-full">
                            <Button texto="Anterior" Active={isPrimeiraPergunta} setAnterior={setAnterior} setIndexAtual={props.setIndexAtual} />
                            <Button texto="Terminar" Active={anyActive} onClick={() => router.push("/finalizado")} />
                        </div>
                        <div className="pt-13">
                            <Button texto="Enviar feedback" onClick={() => router.push("/feedback")} Active={anyActive} />
                        </div>
                    </div>
                ) : (
                    <>
                        <Button texto="Anterior" Active={isPrimeiraPergunta} setAnterior={setAnterior} setIndexAtual={props.setIndexAtual} />
                        <Button texto="Próximo" Active={anyActive} setProxima={setProxima} setIndexAtual={props.setIndexAtual} />
                    </>
                )}
            </div>
        </div>
    )
}