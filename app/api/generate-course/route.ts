import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic, audience, level } = await req.json();

    const prompt = `
You are an expert course designer. Create a structured online course based on this information:
- Topic: ${topic}
- Target Audience: ${audience}
- Difficulty Level: ${level}

Include:
1. A catchy course title
2. 5 modules with short titles
3. 3 bullet points per module explaining key lessons
4. A short conclusion.
`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenAI error:", data);
      return NextResponse.json({ error: "OpenAI API error" }, { status: 500 });
    }

    const course = data.choices?.[0]?.message?.content || "No course generated.";
    return NextResponse.json({ course });
  } catch (error) {
    console.error("Server error:", error);
    return NextResponse.json({ error: "Failed to generate course" }, { status: 500 });
  }
}
