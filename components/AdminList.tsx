import { useState } from "react";
import AdminListItem from "./AdminListItem";
import Button from "./Button";
import ModelAdminItem from "./ModelAdminItem";

export default function AdminList() {

    const [abrirModal, setAbrirModal] = useState<[boolean, string]>([false, ""]);

    return (
        <>
            <h2 className="text-3xl font-semibold">Questões</h2>
            <ul className="flex flex-col gap-5 px-5">
                <AdminListItem setAbrirModal={setAbrirModal} />
            </ul>
            <Button anyActive texto="Adicionar" onClick={() => setAbrirModal([true, "Criar"])} />
            <ModelAdminItem abrirModal={abrirModal} setAbrirModal={setAbrirModal} modalTitle={abrirModal[1]}/>
        </>
    )
}