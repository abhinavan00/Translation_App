import { useState, useEffect } from "react";
import apiCalls from "./api";
import Header from "./components/Header";
import InputDock from "./components/InputDock";

type Message = {
  id: string,
  role: 'user' | 'assistant',
  content: string
}

type UserInput = {
  input: string,
  language: string
}

function App() {
  const [messages, setMessages] = useState<Message[]>([])
  const [userInput, setUserInput] = useState<UserInput>({input: '', language: ''})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
      const chat = async () => {
        if(!userInput.input || isLoading) return

        const userMsg: Message = {id: crypto.randomUUID(), role: 'user', content: userInput.input}
        const updatedMessage: Message[] = [...messages, userMsg]

        try {
          setIsLoading(true)

          const aiResponse = await apiCalls(userInput.input, userInput.language)
          const aiMsg: Message = {id: crypto.randomUUID(), role: 'assistant', content: aiResponse} 

          setMessages([...updatedMessage, aiMsg])
          
        } catch (err) {
          console.log(err)
        } finally {
          setIsLoading(false)
        }
      }

      chat()
  }, [userInput])

  const sendMessage = (input: UserInput) => {
     setUserInput(input)
  } 

  return (
    <div>
      <Header />
      <main>
        <section className={`h-180 w-[80%] mx-auto mt-5 overflow-x-auto`}>
            {
              messages.map(msg => {
                if(msg.role === 'user') {
                  return (
                    <div 
                      key={msg.id}
                      className={`
                        bg-[#E6E8EA] font-jakarta text-left w-[80%] ml-auto p-4 mt-4
                        rounded-b-xl rounded-tl-xl shadow-lg
                      `}
                    >
                      <p className={`text-xs font-medium text-indigo-800 mb-3`} >Enligh (US)</p>
                      <p>{userInput.input}</p>
                    </div>
                  )
                } else if (isLoading) {
                  return (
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
                    </div>
                  )
                } else if (msg.role === 'assistant') {
                  return (
                    <div
                      key={msg.id}
                      className={`
                        bg-white font-jakarta w-[80%] p-4 mt-4 rounded-b-xl rounded-tr-xl
                        shadow-lg
                      `}
                    >
                      <div className={`mb-3 flex items-center gap-2`}>
                        <div className={`w-2 h-2 rounded-full bg-teal-800`}></div>
                        <p className={`text-teal-800 font-semibold text-xs`}>
                          {userInput.language.charAt(0).toUpperCase() + userInput.language.slice(1)}
                        </p>
                      </div>
                      <p className={`text-lg font-semibold`}>
                        {msg.content}    
                      </p> 
                    </div>
                  )
                }
              })
            }
        </section>
        <InputDock sendMessage={sendMessage} />
      </main>
    </div>
  )
}

export default App
