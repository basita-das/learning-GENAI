import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function main() {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
    messages: [
      {
        role: "system",
        content: `You are a smart personal assistant that answers the asked questions.You have access to the following tool: 
        1)webSearch{query}:{query:String} // Search the latest information and real time data on the Internet`,
      },

      {
        role: "user",
        content: `when was iphone 16 launched?`,
      },
    ],

    tools: [
      {
        type: "function",
        function: {
          name: "webSearch",
          description:
            "Search the latest information and real time data on the Internet",
          parameters: {
            // JSON Schema object
            type: "object",
            properties: {
              query: {
                type: "string",
                description: "the search query to look up on the web",
              },
            },
            required: ["query"],
          },
        },
      },
    ],
    tool_choice: "auto",
  });

  const toolCalls = completion.choices[0].message.tool_calls;

  if (!toolCalls) {
    console.log(`Final Answer: ${completion.choices[0].message.content}`);
    return;
  }

  for (const tool of toolCalls) {
    console.log(JSON.stringify(tool, null, 2));
    const functionName = tool.function.name;
    const functionArgs = tool.function.arguments;

    if (functionName === "webSearch") {
      const toolResult = await webSearch(JSON.parse(functionArgs));
      console.log(`Tool Result: ${toolResult}`);
    }
  }
}

main();

function webSearch({ query }) {
  console.log("searching the web....");
  return `Iphone 16 was launched in September 2024.`;
}
