import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

export async function POST(req: NextRequest) {
  try {
    const { text, mode, tone } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: 'Groq API Key not configured' }, { status: 500 });
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    let modePrompt = '';
    switch (mode) {
      case 'short':
        modePrompt = 'Summarize the following text in a very concise manner (max 2-3 sentences).';
        break;
      case 'detailed':
        modePrompt = 'Provide a detailed and comprehensive summary of the following text, capturing all key points, nuances, and context.';
        break;
      case 'bullet':
        modePrompt = 'Summarize the following text using a clear bulleted list of the most important takeaways.';
        break;
      default:
        modePrompt = 'Summarize the following text.';
    }

    let tonePrompt = '';
    switch (tone) {
      case 'professional':
        tonePrompt = 'Use a formal, professional, and sophisticated tone.';
        break;
      case 'simple':
        tonePrompt = 'Use extremely simple, clear, and easy-to-understand language. Avoid jargon.';
        break;
      case 'student':
        tonePrompt = 'Use an encouraging, educational, and student-friendly tone. Explain any complex concepts simply.';
        break;
      default:
        tonePrompt = 'Use a neutral tone.';
    }

    const systemPrompt = `You are an expert AI summarization assistant. 
${modePrompt}
${tonePrompt}
Ensure the summary is accurate and retains the original meaning.
Return ONLY the summary text without any conversational filler or introductory phrases.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.5,
      max_tokens: 1024,
      top_p: 1,
      stream: false,
    });

    const summary = chatCompletion.choices[0]?.message?.content || '';

    return NextResponse.json({ summary });
  } catch (error: any) {
    console.error('Summarization Error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred during summarization' },
      { status: 500 }
    );
  }
}
