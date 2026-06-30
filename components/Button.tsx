interface ButtonProps {
    texto: string
    anyActive?: boolean
    proxima?: boolean
    setProxima?: React.Dispatch<React.SetStateAction<boolean>>
    feedback?: boolean
    voltar?: boolean
    onClick?: () => void;
}
export default function Button(props: ButtonProps) {
    return (
        <button className={`
         px-5 md:px-10 py-4 text-md md:text-2xl
         border rounded-xl
         bg-zinc-800  text-white font-semibold
         transition
         ${!props.anyActive ? "opacity-20 cursor-not-allowed" : "bg-zinc-800 hover:opacity-90 hover:scale-105 hover:shadow-2xs active:bg-white active:text-black cursor-pointer"}
        `}
            onClick={props.onClick}
        >
            {props.texto}
        </button>
    )
}