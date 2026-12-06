import btnIcon from '../assets/submit-btn-icon.svg';

export default function InputDock({getTxt}: {getTxt: Function}) {

    function handleSubmit(formData: FormData) {
        const msg = formData.get('text')
        getTxt(msg)
    }
    return(
        <form 
            action={handleSubmit}
            className={`
                bg-gray-300 w-100 shadow-2xl mt-10 mx-auto py-6
                backdrop-blur-lg border border-white/25 rounded-2xl
                flex justify-center gap-3
                fixed bottom-25 left-12
            `}
        >
            <input 
                type="text" 
                name='text'
                placeholder="Type text here... "
                className={`
                    bg-[#F2F4F6] w-2xs font-jakarta placeholder-[#464554]/70
                    py-2.5 pl-3 rounded-xl
                `}
            />  
            <button type="submit">
                <img 
                    src={btnIcon} 
                    alt="button icon" 
                    className={`bg-[#4338CA] p-4.5 rounded-[50%] cursor-pointer 
                        hover:scale-115 transition-transform duration-700
                    `}
                />
            </button>
        </form>
    )
}