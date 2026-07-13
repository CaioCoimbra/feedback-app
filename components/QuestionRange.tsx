import { useState } from "react";
import QuestionOption from "./QuentionOption";

interface QuestionRangeProps {
    tipo: number
    anyActive?: (isActive: boolean) => void
}

export default function QuestionRange(props: QuestionRangeProps) {
    const isBoolean = +props.tipo === 1 
    const comeco = 1

    let range = 10;

    if (+props.tipo === 2) {
        range = 5;
    } else if (isBoolean) {
        range = 2;
    }

    const [active, setActive] = useState<string | null>(null)

    const handleSelect = (valor: string) => {
        const nextActive = active === valor ? null : valor;
        setActive(nextActive);

        if (props.anyActive) {
            props.anyActive(nextActive !== null);
        }
    };

    

    function Range(reps: number, st: number) {
        const array = []

        for (let i = st; i < (reps + 1); i++) {
            const iStr = `${i}`
            const opc = <QuestionOption onClick={() => handleSelect(iStr)} texto={iStr} isActive={active === iStr} />
            array.push(opc)
        }

        return array
    }
    
    const quantidadeItens = range


    return (
        <div className="flex w-full">
            <ul className={`grid gap-1.5 md:gap-2.5 w-screen md:w-full py-5`} style={{ gridTemplateColumns: `repeat(${quantidadeItens}, minmax(0, 1fr))`, }}>
                {!isBoolean ? (
                    <>
                        {Range(range, comeco)}
                    </>
                ) : (
                    <>
                        <QuestionOption onClick={() => handleSelect("Não")} texto="Não" isActive={active === "Não"} />
                        <QuestionOption onClick={() => handleSelect("Sim")} texto="Sim" isActive={active === "Sim"} />
                    </>
                )}
            </ul>
        </div>
    )
}