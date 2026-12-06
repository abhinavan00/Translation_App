import { useState, useEffect } from "react";
import apiCalls from "./api";
import Header from "./components/Header";
import InputDock from "./components/InputDock";

function App() {
  const [messages, setMessages] = useState('')
  const [text, setText] = useState('')

  useEffect(() => {
      if(text) {
        async function apiResponse() {
          const response:string = await apiCalls(text)
    
          setMessages(response)
        }
    
        apiResponse()
      }
  }, [text])

  function getText(txt: string) {
    setText(txt)
    
  }

  return (
    <div>
      <Header />
      <main>
        <section className={`border h-180 w-[80%] mx-auto mt-5 overflow-x-auto`}>
            <div 
              className={`
                bg-[#E6E8EA] text-right w-[80%] ml-auto px-3 py-4 mt-2
                rounded-b-xl rounded-tl-xl shadow-lg
              `}
            >
              <p>{text}</p>
            </div>
            <div
              className={`
                bg-white w-[80%] p-4 mt-4 rounded-b-xl rounded-tr-xl
                shadow-lg
              `}
            >
              <p>{messages}</p>
            </div>
        </section>
        <InputDock getTxt={getText}/>
      </main>
    </div>
  )
}

export default App
