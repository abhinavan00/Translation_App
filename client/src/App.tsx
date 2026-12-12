import { useState, useEffect, useRef } from "react";
import apiCalls from "./api";
import Header from "./components/Header";
import Footer from "./components/Footer";
import InputDock from "./components/InputDock";

type Message = {
  id: string,
  role: 'user' | 'assistant',
  content: string,
  language: string
}

type UserInput = {
  input: string,
  language: string
}

function App() {
  const [messages, setMessages] = useState<Message[]>([])
  const [userInput, setUserInput] = useState<UserInput>({input: '', language: ''})
  const [isLoading, setIsLoading] = useState(false)
  const messageRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    messageRef.current?.scrollIntoView({behavior: 'smooth'})
  }, [messages])

  useEffect(() => {
      const chat = async () => {
        if(!userInput.input.trim() || isLoading) return

        const userMsg: Message = {
          id: crypto.randomUUID(), 
          role: 'user', 
          content: userInput.input,
          language: 'English(US)'
        }
        const aiMsgId = crypto.randomUUID()
        const updatedMessage: Message[] = [...messages, userMsg]

        setMessages([...updatedMessage, {id: aiMsgId, role: 'assistant', content: '', language: userInput.language}])
        setIsLoading(true)

        try {
          const aiResponse = await apiCalls(userInput.input.trim(), userInput.language)
          
          setMessages(prev => {
            return prev.map(msg => {
              return msg.id === aiMsgId ? {...msg, content: aiResponse} : msg
            })
          })
          
        } catch (err) {
          console.log(err)
        } finally {
          setIsLoading(false)
        }
      }

      chat()
  }, [userInput])

  const sendMessage = (input: UserInput) => {
    if(!input.input.trim()) return
    setUserInput(input)
  } 

  console.log(userInput)
  return (
    <div>
      <Header />
      <main>
        <section className={`h-full w-full px-10 pb-68 pt-22 mx-auto overflow-y-auto`}>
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
                      <p>{msg.content}</p>
                    </div>
                  )
                } else if (msg.role === 'assistant') {
                  if(!msg.content) {
                    return (
                      <div 
                        key={msg.id}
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
                  } else {
                      return (
                        <div
                          key={msg.id}
                          ref={messageRef}
                          className={`
                            bg-white font-jakarta w-[80%] p-4 mt-4 rounded-b-xl rounded-tr-xl
                            shadow-lg 
                          `}
                        >
                          <div className={`mb-3 flex items-center gap-2`}>
                            <div className={`w-2 h-2 rounded-full bg-teal-800`}></div>
                            <p className={`text-teal-800 font-semibold text-xs`}>
                              {msg.language.charAt(0).toUpperCase() + msg.language.slice(1)}
                            </p>
                          </div>
                          <p className={`text-lg font-semibold`}>
                            {msg.content}    
                          </p> 
                        </div>
                      )
                  }
                } 
              })
            }
        </section>
        <InputDock sendMessage={sendMessage} isLoading={isLoading} input={userInput.input} />
        <Footer />
      </main>
    </div>
  )
}

export default App
