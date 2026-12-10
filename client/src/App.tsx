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

  console.log(text)
  return (
    <div>
      <Header />
      <main>
        <section className={`border h-180 w-[80%] mx-auto mt-5 overflow-x-auto`}>
            
            {
              text.input ?
              <div 
                className={`
                  bg-[#E6E8EA] font-jakarta text-right w-[80%] ml-auto p-4 mt-2
                  rounded-b-xl rounded-tl-xl shadow-lg
                `}
              >
                <p>{text.input}</p>
              </div> : null
            }
            {
              messages ? 
              <div
                className={`
                  bg-white font-jakarta w-[80%] p-4 mt-4 rounded-b-xl rounded-tr-xl
                  shadow-lg
                `}
              >
                <p>{messages}</p>
              </div> : isLoading? 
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
              </div> : null
            }
        </section>
        <InputDock getTxt={getText}/>
      </main>
    </div>
  )
}

export default App
