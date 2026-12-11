export default async function apiCalls(text:string, language: string) {

    // const res = await fetch('http://localhost:8001/api/translate', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json'
    //     },
    //     body: JSON.stringify({userPrompt: `Convert ${text} text into ${language} language.`})
    // })

    // const data = await res.json()
    // return data.response

    return `Convert this "${text}" text into "${language}" language.`
}