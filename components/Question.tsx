import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import Counter from "./Counter";
import QuestionRange from "./QuestionRange";
import { useRouter } from "next/router";

interface QuestionProps {
    question: string
    range?: number[]
    boolean?: boolean
    isUltimo?: boolean
}

export default function Question(props: QuestionProps) {
    const isEnd = props.isUltimo

    const [anyActive, setAnyActive] = useState(false);
    const [proxima, setProxima] = useState(false)
    const [isVisible, setIsVisible] = useState(true);
    const isFirstRender = useRef(true);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        
        setIsVisible(false);

        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 500);

        return () => clearTimeout(timer);
    }, [proxima]);

    const handleQuestionStatus = (hasActiveItem: boolean) => {
        setAnyActive(hasActiveItem);
    };

    const router = useRouter()

    return (
        <div
            className={`flex flex-col w-full px-5 xl:w-3/4 gap-4 md:gap-10 transition-all ease-out
        ${isVisible
                    ? 'opacity-100 duration-1000'
                    : 'opacity-0 duration-500'     
                }`}
            style={{
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)',
                WebkitMaskSize: '100% 300%',
                maskSize: '100% 300%',
                WebkitMaskPosition: isVisible ? '0% 0%' : '0% 100%',
                maskPosition: isVisible ? '0% 0%' : '0% 100%',
            }}
        >
            <Counter isUltimo={isEnd} />
            <div className="flex flex-col items-center gap-4 md:gap-8">
                <h2 className="text-3xl md:text-5xl">{props.question}</h2>

                <QuestionRange range={props.range} boolean={props.boolean} anyActive={handleQuestionStatus} />

            </div>
            <div className="flex w-full justify-between">
                {isEnd ? (
                    <div className="w-full">
                        <div className="flex justify-between w-full">
                            <Button texto="Anterior" onClick={() => router.back()} anyActive proxima={true} setProxima={setProxima} />
                            <Button texto="Terminar" anyActive={anyActive} proxima={true} setProxima={setProxima} />
                        </div>
                        <div className="pt-13">
                            <Button texto="Enviar feedback" onClick={() => router.push("/feedback")} anyActive={anyActive} proxima={true} setProxima={setProxima} />
                        </div>
                    </div>
                ) : (
                    <>
                        <Button texto="Anterior" anyActive onClick={() => router.back()} proxima={true} setProxima={setProxima} />
                        <Button texto="Próximo" anyActive={anyActive} proxima={true} setProxima={setProxima} />
                    </>
                )}
            </div>
        </div>
    )
}