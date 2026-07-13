import Button from "../../components/Button";
import Header from "../../components/Header";

export default function Auth() {
    const inputStyle = "px-3 py-2 rounded-lg bg-slate-100 text-xl"
    const divForm = "flex flex-col gap-3"

    return (
        <>
            <Header />
            <main className="flex flex-1 flex-col pb-20 items-center justify-center bg-white gap-10">
                <h2 className="text-4xl">Autenticação</h2>
                <div className="flex flex-col text-3xl gap-5 w-[95%] md:w-150">
                    <div className={`${divForm}`}>
                        <label htmlFor="">Usuário</label>
                        <input className={`${inputStyle}`} type="text" />
                    </div>
                    <div className={`${divForm}`}>
                        <label htmlFor="">Senha</label>
                        <input className={`${inputStyle}`} type="password" />
                    </div>
                </div>
                <Button texto="Entrar" />
            </main>
        </>
    )
} 