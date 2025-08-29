import { NextRequest } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export async function getResponse(prompt: string) {
  const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

  const response = await model.generateContentStream({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
  });

  return response;
}

export async function POST(req: NextRequest) {
  const { prompt } = await req.json();

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const geminiResponse = await getResponse(prompt);
      for await (const chunk of geminiResponse.stream) {
        const text = chunk.candidates?.[0]?.content?.parts?.[0]?.text || "";
        controller.enqueue(encoder.encode(text));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
