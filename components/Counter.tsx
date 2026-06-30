export default function Counter({ isUltimo = false }: { isUltimo?: boolean }) {

    const isEnd = isUltimo

    return (
        <>
            <h3>Pergunta <strong>{isEnd ? "12" : "2"}</strong> de <strong>12</strong></h3>
        </>
    )
}