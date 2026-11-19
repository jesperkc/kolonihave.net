import { APIEvent } from "@solidjs/start/server";
import OpenAI from "openai";

console.log('VITE_OPENAI_KEY',process.env.VITE_OPENAI_KEY);
const openai = new OpenAI({
  apiKey: process.env.VITE_OPENAI_KEY,
});




export async function POST(params: APIEvent) {

  console.log('question',params);
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: params,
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
          required: ["reply_id", "author", "content", "timestamp"],
          properties: {
            author: {
              type: "string",
              description: "Name or username of the person replying.",
            },
            content: {
              type: "string",
              description: "The text content of the reply.",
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

  if (response) {
    console.log(response.choices);
  }

  console.log('Server GET');
  return response
}

export function GET() {
  // ...
}

export function PATCH() {
  // ...
}

export function DELETE() {
  // ...
}
