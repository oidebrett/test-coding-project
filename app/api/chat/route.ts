import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai('gpt-4o-mini', {
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: process.env.OPENROUTER_API_KEY,
    }),
    messages,
    system: 'You are a friendly and helpful AI assistant. You can have casual conversations, answer questions, and help with various tasks. Be concise but warm in your responses.',
  });

  return result.toDataStreamResponse();
}
