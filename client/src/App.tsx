import { useState, useEffect } from "react";
import apiCalls from "./api";
import Header from "./components/Header";
import InputDock from "./components/InputDock";

function App() {
  const [apiRes, setApiRes] = useState(null)

  // useEffect(() => {
  //   async function apiResponse() {
  //     const response = await apiCalls()

  //     setApiRes(response)
  //   }

  //   apiResponse()
  // }, [])

  return (
    <main>
      <Header />
      <InputDock />
    </main>
  )
}

export default App
