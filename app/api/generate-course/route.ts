import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { topic, audience, level } = await req.json()

    if (!topic || !audience || !level) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const prompt = `
    Create a detailed online course outline about "${topic}" for "${audience}".
    The course should be suitable for a ${level} level.
    Include:
    - A short course description
    - 5 main modules with titles and short summaries
    - Key learning outcomes.
    Respond in clear, formatted text.
    `

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are an expert course creator." },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
      }),
    })

    const data = await response.json()

    // Pour debug : afficher la réponse brute
    console.log("✅ OpenAI response:", JSON.stringify(data, null, 2))

    // Correction ici 👇 (le contenu peut être dans message.content ou dans text)
    const course =
      data?.choices?.[0]?.message?.content ||
      data?.choices?.[0]?.text ||
      "Erreur : la génération est vide."

    return NextResponse.json({ course })
  } catch (error) {
    console.error("❌ API error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
