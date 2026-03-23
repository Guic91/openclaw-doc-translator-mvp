import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { text, target } = await req.json();

  try {
    const res = await fetch('https://libretranslate.com/translate', {
      method: 'POST',
      body: JSON.stringify({
        q: text,
        source: 'fr',
        target,
        format: 'text',
      }),
      headers: { 'Content-Type': 'application/json' },
    });
    const data = await res.json();
    return NextResponse.json({ translated: data.translatedText });
  } catch (error) {
    return NextResponse.json({ error: 'Translation failed' }, { status: 500 });
  }
}