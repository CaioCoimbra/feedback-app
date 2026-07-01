import { useState } from "react";
import AdminListItem from "./AdminListItem";
import Button from "./Button";
import ModalAdminItem from "./ModalAdminItem";
import { bancoQuestoes } from "@/pages/api/bancoDeQuestoes";

export default function AdminList() {

    const [abrirModal, setAbrirModal] = useState<[boolean, string]>([false, ""]);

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