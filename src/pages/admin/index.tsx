import AdminList from "../../../components/AdminList";
import Header from "../../../components/Header";

export default function Admin() {
    return (
        <>
            <Header />
            <main className="flex flex-col flex-1 py-20 bg-white items-center gap-5">
                <AdminList />
            </main>
        </>
    )
}