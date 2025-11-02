import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { topic, audience, level } = req.body;

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
You are CourseWizard AI.
Create a complete online course structure about "${topic}".
Target audience: ${audience}.
Level: ${level}.
Generate:
1. A short course title.
2. 5 modules with titles.
3. For each module, 3-4 lessons with clear explanations.
4. Add a short quiz (3 questions) at the end of each module.
Return the result in clean text format.
`;

  const completion = await client.chat.completions.create({
    model: "gpt-4-turbo",
    messages: [{ role: "user", content: prompt }],
  });

  const output = completion.choices[0].message.content;
  res.status(200).json({ result: output });
}
