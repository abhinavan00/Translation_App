import { useState, useEffect } from "react";
import apiCalls from "./api";
import Header from "./components/Header";
import InputDock from "./components/InputDock";

type promptObj = {
  input: string,
  language: string
}

function App() {
  const [messages, setMessages] = useState('')
  const [text, setText] = useState<promptObj>({input: '', language: ''})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
      if(text.input && text.language) {
        const apiResponse = async() => {
          setIsLoading(true)

          try{
            const response:string = await apiCalls(text.input, text.language)

            setMessages(response)
          } catch (err) {
            console.log(err)
          } finally {
            setIsLoading(false)
          }
    
        }
    
        apiResponse()
      }
  }, [text])

  function getText(promptObj: {input: string, language: string}) {
    setText(promptObj)
  }

  return (
    <div>
      <Header />
      <main>
        <section className={`h-180 w-[80%] mx-auto mt-5 overflow-x-auto`}>
            
            {
              text.input ?
              <div 
                className={`
                  bg-[#E6E8EA] font-jakarta text-left w-[80%] ml-auto p-4 mt-2
                  rounded-b-xl rounded-tl-xl shadow-lg
                `}
              >
                <p className={`text-xs font-medium text-indigo-800 mb-3`} >Enligh (US)</p>
                <p>{text.input}</p>
              </div> : null
            }
            {
              isLoading ? 
              <div 
                className={`bg-white font-jakarta w-[80%] p-4 mt-4 rounded-b-xl rounded-tr-xl
                    shadow-lg`}
              >
                <div className={`animate-pulse`}>
                    <div className={`h-2 w-full bg-gray-400 rounded`} />
                    <div className={`flex gap-7 mt-2`}>
                      <div className={`h-2 w-[60%] bg-gray-400 rounded`}></div>
                      <div className={`h-2 w-[30%] bg-gray-400 rounded`}></div>
                    </div>
                    <div className={`h-2 w-full bg-gray-400 rounded mt-2`} />
                  </div>
              </div> : messages.length > 0 ? 
              <div
                className={`
                  bg-white font-jakarta w-[80%] p-4 mt-4 rounded-b-xl rounded-tr-xl
                  shadow-lg
                `}
              >
                <div className={`mb-3 flex items-center gap-2`}>
                  <div className={`w-2 h-2 rounded-full bg-teal-800`}></div>
                  <p className={`text-teal-800 font-semibold text-xs`}>
                    {text.language.charAt(0).toUpperCase() + text.language.slice(1)}
                  </p>
                </div>
                  <p className={`text-lg font-semibold`}>
                        {messages}
                  </p>
              </div>: null
            }
        </section>
        <InputDock getTxt={getText}/>
      </main>
    </div>
  )
}

export default App
