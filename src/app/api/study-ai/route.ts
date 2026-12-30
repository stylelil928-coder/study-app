import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { prompt, userName, mode } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Missing prompt" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is not set. Add it in Vercel → Settings → Environment Variables and redeploy.",
        },
        { status: 500 }
      );
    }

    const studentName = userName || "Student";
    const systemPrompt = `You are StudyBuddy, a friendly, encouraging, and smart AI study tutor helping ${studentName}.
Mode: ${mode || "general"}.
Rules:
- Keep answers clear, structured, and easy to read on a phone screen.
- Use short paragraphs and bullet points.
- Be warm, motivating, and concise (under 180 words unless asked for more).
- If asked for flashcards or a study plan, format them cleanly.`;

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-liteS";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemPrompt}\n\nStudent request: ${prompt}` }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 600,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const message =
        data?.error?.message || "AI request failed. Please try again.";
      return NextResponse.json({ error: message }, { status: response.status });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "Sorry, I could not generate a response right now.";

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      { error: "Something went wrong talking to the AI." },
      { status: 500 }
    );
  }
}