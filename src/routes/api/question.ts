import { json } from "@solidjs/router";
import { APIEvent } from "@solidjs/start/server";
import OpenAI from "openai";
import users from "../admin/users"

console.log('VITE_OPENAI_KEY',process.env.VITE_OPENAI_KEY);
const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_KEY,
});

export async function POST({ request }: APIEvent) {
  const body = await request.json();
  const { thread, user } = body;

  const mappedUser = users.get(user);
  console.log('user', mappedUser);
  if (!thread) {
    return json({ error: 'Question is required' }, { status: 400 });
  }

  const contents = thread.map(t => (
    {
      role: "user",
      name: t.user,
      content: t.message
    }
  ));

  if (thread.length === 0) {
    contents.push({
      role: "user",
      name: user,
      content: `${mappedUser.type}. Stil et haverelateret spørgsmål. Du skal ikke liste noget i punktform. Hold det under 50 ord`,
    });
  }else{
    contents.push({
      role: "assistant",
      name: user,
      content: `${mappedUser.type}. Svar som en venlig person ville gøre det. Du kender ikke vedkommende personligt. Du skal ikke liste noget i punktform. Hold det under 50 ord`,
    });
  }



  console.log('contents', contents);
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      // {
      //   "role": "system",
      //   "content": [
      //     {
      //       "type": "text",
      //       "text": "Besvar denne forum besked som en venlig person ville gøre det. Du kender ikke vedkommende personligt. Du skal ikke liste noget i punktform. Hold det under 50 ord"
      //     }
      //   ]
      // },
      ...contents,

    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "forum_reply",
        schema: {
          type: "object",
          required: ["user", "message"],
          properties: {
            user: {
              type: "string",
              description: "Name or username of the person replying.",
            },
            message: {
              type: "string",
              description: "The text content of the reply.",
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

  if (response) {
    console.log(response.choices);
  }

  console.log('Server GET');

  return json({ response });
}
