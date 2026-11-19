import { json } from "@solidjs/router";
import { APIEvent } from "@solidjs/start/server";
import OpenAI from "openai";

console.log("VITE_OPENAI_KEY", process.env.VITE_OPENAI_KEY);
const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_KEY,
});

export async function POST({ request }: APIEvent) {
  const body = await request.json();
  const { thread, user } = body;
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: 'Skriv en nedtonet overskrift til dette forum indlæg. Brug korrekte store og små bogstaver som man gør i det danske sprog: "Hej alle. Jeg har et kæmpe problem med snegle og dræbersnegle i min have. De æder alt, hvad de kommer i nærheden af, og jeg er ved at miste modet. Jeg har prøvet at lægge øl-fælder, kaffegrums, æggeskaller og kobbertape, men intet virker. Er der nogen, der har et mirakelmiddel mod disse slimede skadedyr?"',
          },
        ],
      },
    ],
    temperature: 1,
    max_completion_tokens: 2048,
    top_p: 1,
    frequency_penalty: 0,
    presence_penalty: 0,
  });

  if (response) {
    console.log(response.choices);
  }

  console.log("Server GET");

  return json({ response });
}
