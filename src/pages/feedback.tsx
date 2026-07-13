import { useRouter } from "next/router";
import Button from "../../components/Button";
import Header from "../../components/Header";

export default function Feedback() {
    const router = useRouter()

    return (
        <>
            <Header />
            <main className="flex flex-1 flex-col py-20 px-5 items-center bg-white">
                <div className="flex flex-col flex-1 w-full xl:w-3/4 gap-5">
                    <div className="flex flex-col gap-2.5">
                        <h2 className="text-2xl font-semibold">Sua Opinião</h2>
                        <h3 className="text-xl font-medium">Use este espaço para enviar uma sugestão, fazer um comentário ou relatar um problema.</h3>
                    </div>
                    <textarea className="flex-1 text-lg bg-slate-100 w-full rounded-lg px-3 py-2 resize-none" name="" id="" placeholder="Escreva aqui..."></textarea>
                    <div className="flex justify-between">
                        <Button texto="Cancelar" Active onClick={() => router.back()} />
                        <Button texto="Enviar" Active onClick={() => router.push("/finalizado")} /> {/* So deixar ativo caso tenha mais de 10 palavras no input box */}
                    </div>
                </div>
            </main>
        </>
    )
}