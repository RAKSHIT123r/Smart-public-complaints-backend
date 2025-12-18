import Groq from "groq-sdk";

export async function chatWithAI(userMessage) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY missing in environment variables");
  }

  const groq = new Groq({ apiKey });

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // ✅ UPDATED MODEL
      messages: [
        { role: "user", content: userMessage }
      ],
    });

    return completion.choices[0].message.content;
  } catch (err) {
    console.error("🔥 GROQ ERROR:", err);
    throw err;
  }
}
