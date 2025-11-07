import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { topic, audience, level } = await req.json()

    // Vérifie que tout est présent
    if (!topic || !audience || !level) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    }

    // Appel API OpenAI
    const prompt = `Crée un plan de cours complet sur "${topic}" destiné à ${audience}, niveau ${level}. 
    Donne une description, les objectifs, et un plan détaillé des modules.`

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
    const course = data.choices?.[0]?.message?.content || "Erreur lors de la génération du cours."

    return NextResponse.json({ course })
  } catch (error) {
    console.error("Erreur API:", error)
    return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 })
  }
}
