import express, { response } from 'express';
import 'dotenv/config';
import cors from 'cors';
import OpenAI from 'openai';
import { error } from 'node:console';

const PORT = 8001
const app = express()
const client = new OpenAI()

// MIDDLEWARE
app.use(express.json())
app.use(cors())

app.post('/api/translate', async(req, res) => {

    const { userPrompt } = req.body

    try {
        const response = await client.responses.create({
            model: process.env.OPENAI_MODEL,
            input: userPrompt,
        })

        return res.status(200).json({response: response.output_text})
    } catch (error: unknown) {
        console.log(error)
        return res.status(500).json({response: 'Unable to get response!'})
    } 

})

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})