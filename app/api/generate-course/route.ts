import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { topic, audience, level } = await req.json()

    if (!topic || !audience || !level) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const prompt = `
      Create a detailed course outline about "${topic}" for "${audience}".
      The course should be at a ${level} level. 
      Include a short description and 5 key modules.
    `

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      }),
    })

    const data = await response.json()

    // ✅ Ajout pour debug
    console.log("✅ OpenAI response:", data)

    const course = data?.choices?.[0]?.message?.content || "No content generated."
    return NextResponse.json({ course })
  } catch (error) {
    console.error("❌ API error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
