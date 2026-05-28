import { NextResponse } from 'next/server';
import { ai, GEMINI_MODEL } from '@/lib/gemini';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { message, mode } = body;

    let systemPrompt = '';

    if (mode === 'answer') {
      systemPrompt = `
      You are an educational AI assistant.
      Answer student questions clearly.
      If information is missing, say you do not know.
      `;
    }

    if (mode === 'quiz') {
      systemPrompt = `
      Generate 5 quiz questions with answers.
      Return clean formatting.
      `;
    }

    if (mode === 'summary') {
      systemPrompt = `
      Summarize the content into concise bullet points.
      Avoid hallucinations.
      `;
    }

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.4,
      },
    });

    return NextResponse.json({
      success: true,
      reply: response.text,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      error: 'Something went wrong',
    });
  }
}
