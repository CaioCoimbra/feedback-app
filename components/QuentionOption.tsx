interface QuestionOptionProps {
    texto: string
    isActive?: boolean
    isRange?: boolean
    onClick: () => void
}

export default function QuestionOption({ texto, isActive = false, onClick }: QuestionOptionProps) {
 
    return (
        <li onClick={onClick} className={`flex flex-col justify-around items-center 
        rounded-xl 
        h-20 md:h-40 w-full cursor-pointer
        text-2xl md:text-3xl
        transition
        hover:opacity-90 hover:scale-102 hover:shadow-2xl hover:bg-zinc-800 hover:text-white
        active:bg-white active:text-black
        ${!isActive ? 'bg-slate-100' : 'bg-zinc-800 text-white'}
        `}>
            <p>{texto}</p>
        </li>
    )
}