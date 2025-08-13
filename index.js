const { OpenAI } = require("openai");
require("dotenv").config();
const openai=new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function chatWithGPT() {
    try{
        const completion=await openai.chat.completions.create({
            model:"gpt-3.5-turbo",
            messages:[
                {role:"user",content:"tell me a joke"}

            ]

        })
    console.log("ChatGPT:",completion.choices[0].message.content);
    }
catch(error){
 console.error("error ",error);
}
    
}
chatWithGPT();