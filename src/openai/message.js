import OpenAI from "openai";

console.log(process.env.OPENAI_KEY);
const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

const response = await openai.chat.completions.create({
  model: "gpt-4o-mini",
  messages: [
    {
      role: "user",
      content: [
        {
          type: "text",
          text: 'Besvar denne forum besked som en venlig person ville gøre det. Du kender ikke vedkommende: "Hej alle. Jeg har et kæmpe problem med snegle og dræbersnegle i min have. De æder alt, hvad de kommer i nærheden af, og jeg er ved at miste modet. Jeg har prøvet at lægge øl-fælder, kaffegrums, æggeskaller og kobbertape, men intet virker. Er der nogen, der har et mirakelmiddel mod disse slimede skadedyr?"',
        },
      ],
    },
  ],
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "forum_reply",
      schema: {
        type: "object",
        required: ["reply_id", "post_id", "author", "content", "timestamp", "likes"],
        properties: {
          likes: {
            type: "number",
            description: "The number of likes the reply has received.",
          },
          author: {
            type: "string",
            description: "Name or username of the person replying.",
          },
          content: {
            type: "string",
            description: "The text content of the reply.",
          },
          post_id: {
            type: "string",
            description: "Identifier of the forum post being replied to.",
          },
          reply_id: {
            type: "string",
            description: "Unique identifier for the reply.",
          },
          timestamp: {
            type: "string",
            description: "The date and time when the reply was posted.",
          },
        },
        additionalProperties: false,
      },
      strict: true,
    },
  },
  temperature: 1,
  max_completion_tokens: 2048,
  top_p: 1,
  frequency_penalty: 0,
  presence_penalty: 0,
});

console.log("Goooo");
if (response) {
  console.log(response.choices);
}
