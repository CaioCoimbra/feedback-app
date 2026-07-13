interface ButtonProps {
    texto: string
    Active?: boolean
    setAnterior?: React.Dispatch<React.SetStateAction<boolean>>
    setProxima?: React.Dispatch<React.SetStateAction<boolean>>
    setIndexAtual?: React.Dispatch<React.SetStateAction<number>>
    onClick?: () => void
}

export default function Button(props: ButtonProps) {
    const isActive = props.Active ?? true;

    const handleClick = () => {
        if (!isActive) return;

        if (props.setProxima && props.setIndexAtual) {
            props.setIndexAtual(prev => prev + 1)
        }

        if (props.setAnterior && props.setIndexAtual) {
            props.setIndexAtual(prev => prev - 1)
        }

        if (props.onClick) {
            props.onClick();
        }
    };

    return (
        <button
            className={`
                px-5 md:px-10 py-4 text-md md:text-2xl
                border rounded-xl
                bg-zinc-800 text-white font-semibold
                transition duration-200
                ${!isActive
                    ? "opacity-20 cursor-not-allowed"
                    : "hover:opacity-90 hover:scale-105 hover:shadow-2xs active:bg-white active:text-black cursor-pointer"
                }
            `}
            disabled={!isActive}
            onClick={handleClick}
        >
            {props.texto}
        </button>
    );
}