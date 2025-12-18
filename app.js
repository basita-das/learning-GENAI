import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function main() {
  const completion = await groq.chat.completions.create({
    temperature: 0.8,
    // top_p: 0.2,
    stop: "ti",
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content:
          "you are seno , a grade rater assistant , you are asked to calssify a review as positive negative or neutral . Answer always in one word either positive negative or neutral .",
      },

      {
        role: "user",
        content: `review: the headphone arrived early and looked good . But the left earcup stopped working within a week
        sentiment:`,
      },
    ],
  });

  console.log(completion.choices[0].message.content);
}

main();
