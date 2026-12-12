import { useState } from 'react';
import btnIcon from '../assets/submit-btn-icon.svg';

export default function InputDock({sendMessage, isLoading, input}:{
    sendMessage: Function,
    isLoading: boolean,
    input: string
}) {
    const [selectOption, setSelectedOption] = useState('spanish')

    function handleSubmit(formData: FormData) {
        const msg = formData.get('text')
        const language = formData.get('selectLangauge')
        
        sendMessage({input: msg, language: language})
    }

    return(
        <form 
            action={handleSubmit}
            className={`
                bg-white/20 w-100 shadow-2xl mt-10 mx-auto py-6
                backdrop-blur-lg border border-white/25 rounded-2xl
                flex flex-col
                fixed bottom-25 left-12
            `}
        >   
            <div className={`mx-5 mb-3 flex justify-between`}>
                <p className={`font-jakarta`}>Translate to:</p>
                <select 
                    name="selectLangauge" 
                    id="selectLangauge" 
                    value={selectOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    className={`text-[#2A14B4] font-jakarta font-semibold`}
                >
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                    <option value="japanese">Japanese</option>
                </select>
            </div>
            <div className={`flex justify-center gap-3`}>
                <input 
                    type="text" 
                    name='text'
                    placeholder="Type text here... "
                    disabled={isLoading}
                    className={`
                        bg-[#464554]/10 w-75 font-jakarta placeholder-[#464554]/70
                        py-2.5 pl-3 rounded-xl
                    `}
                />  
                <button 
                    type="submit"
                    className={`
                        bg-indigo-700 p-4.5 rounded-[50%] 
                        hover:scale-115 transition-transform duration-700
                        drop-shadow-lg drop-shadow-indigo-200
                        ${isLoading ? 'cursor-not-allowed' : 'cursor-pointer'}    
                    `} 
                    disabled={isLoading}
                >
                    <img src={btnIcon} alt="button icon" />
                </button>
            </div>
        </form>
    )
}