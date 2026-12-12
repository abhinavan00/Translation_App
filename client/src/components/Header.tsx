import icon from '../assets/translate-icon.svg';

export default function Header() {
    return (
        <header 
            className={`
                bg-[#F7F9FB]/80 backdrop-blur-2xl drop-shadow-2xl border-b border-gray-200
                pl-6 py-4 flex gap-3 items-center
                w-full fixed 
            `}
        >
            <img 
                className='bg-[#F2EFFF] p-2 rounded-lg shadow-lg border border-[#100069]/10' 
                src={icon} 
                alt='logo'
            />
            <div>
                <p className={`font-jakarta text-[#191C1E] font-semibold text-xl`}>
                    Lumina Lingua
                </p>
                <p className={`font-jakarta text-[#464554] font-semibold text-xs`}>
                    Translate
                </p>
            </div>
        </header>
    )
}