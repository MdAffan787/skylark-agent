const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function askGemini(prompt){

    for(let i=0;i<3;i++){

        try{

            const response=await ai.models.generateContent({

                model:"gemini-3.5-flash",

                contents:prompt

            });

            return response.text;

        }catch(err){

            console.log("Retry...",i+1);

            await new Promise(r=>setTimeout(r,2000));

        }

    }

    return "Gemini is currently unavailable. Please try again.";

}

module.exports=askGemini;