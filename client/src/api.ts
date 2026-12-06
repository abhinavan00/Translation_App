export default async function apiCalls(text:string) {

    const res = await fetch('http://localhost:8001/api/translate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({userPrompt: 'hi'})
    })

    const data = await res.json()

    return data.message
}