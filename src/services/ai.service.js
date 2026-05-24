import dotenv from 'dotenv'

dotenv.config()
import OpenAI from 'openai'

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// })

export const summarizeContent =
  async (content) => {

    const prompt = `
      Summarize the following content.

      Return:
      1. Short Summary
      2. Key Points
      3. Main Insights

      Keep response concise and readable.

      Content:
      ${content}
    `
console.log(prompt)
    // const response = 
    //   await client.chat.completions.create({
    //     model: 'gpt-4.1-mini',

    //     messages: [
    //       {
    //         role: 'user',
    //         content: prompt,
    //       },
    //     ],
    //   })

    return response.choices[0]
      .message.content
  }