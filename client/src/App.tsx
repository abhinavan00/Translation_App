import { useState, useEffect } from "react";
import apiCalls from "./api";
import Header from "./components/Header";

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
    </main>
  )
}

export default App
