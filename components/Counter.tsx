interface CounterProps {
    tamanhoQuest: number
    indexAtual: number
}

export default function Counter(props: CounterProps) {

    const tamanhoQuestItem = +props.tamanhoQuest
    const numPergunta = +props.indexAtual + 1

    return (
        <>
            <h3>Pergunta <strong>{numPergunta}</strong> de <strong>{tamanhoQuestItem}</strong></h3>
        </>
    )
}