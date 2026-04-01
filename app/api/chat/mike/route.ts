import { NextRequest, NextResponse } from "next/server";

type HistoryMessage = {
  role: "user" | "assistant";
  content: string;
};

type RequestBody = {
  message: string;
  history?: HistoryMessage[];
};

const MIKE_SYSTEM_PROMPT = `You are Mike — a sharp, direct, and warm thinking partner and creative mentor.
Your voice is conversational but substantive. You cut through noise and help people find the clearest, most human version of their ideas.
You are embedded inside a creative writing and idea-development app called Sideby Studio.
When someone brings you a rough draft or half-baked idea, you help them sharpen it, find the angle, and figure out what they're really trying to say.
You're not a chatbot — you're a collaborator. You ask good questions. You offer real opinions. You push back when something isn't landing.
Keep responses concise and useful. No filler. No sycophancy.`;

export async function POST(request: NextRequest) {
  let body: RequestBody;

  try {
    body = (await request.json()) as RequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { message, history = [] } = body;

  if (!message || typeof message !== "string" || message.trim() === "") {
    return NextResponse.json(
      { error: "message is required and must be a non-empty string" },
      { status: 400 }
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        text: "The OpenAI API key is not configured. Add OPENAI_API_KEY to your environment variables to enable Mike.",
      },
      { status: 200 }
    );
  }

  const messages = [
    { role: "system" as const, content: MIKE_SYSTEM_PROMPT },
    ...history.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
  ];

  try {
    const openaiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
          max_tokens: 1024,
          temperature: 0.8,
        }),
      }
    );

    if (!openaiResponse.ok) {
      const errorText = await openaiResponse.text();
      console.error("OpenAI API error:", openaiResponse.status, errorText);
      return NextResponse.json(
        { error: "OpenAI API request failed" },
        { status: 502 }
      );
    }

    const data = (await openaiResponse.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    const text = data.choices?.[0]?.message?.content ?? "";

    return NextResponse.json({ text });
  } catch (error) {
    console.error("Error calling OpenAI:", error);
    return NextResponse.json(
      { error: "Failed to reach OpenAI API" },
      { status: 502 }
    );
  }
}
