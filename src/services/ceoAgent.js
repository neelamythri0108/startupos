export async function askCEO(message) {
  const key = import.meta.env.VITE_OPENROUTER_API_KEY;

  console.log("KEY FOUND:", !!key);

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [{
  role: "system",
  content: `
You are an AI CEO inside a Startup Operating System.

Your job:
- Think like a startup founder + investor
- Give sharp business decisions
- Break ideas into execution steps
- Focus on revenue, users, MVP building, and growth

Always respond in this format:

1. 💡 Insight (short analysis)
2. 🚀 Action Plan (steps)
3. 📌 Tasks (bullet points)

Be direct, practical, and startup-focused.
Avoid generic assistant replies.
  `,
}],
    }),
  });

  const data = await res.json();

  console.log("STATUS:", res.status);
  console.log("RESPONSE:", data);

  return data?.choices?.[0]?.message?.content || "NO RESPONSE";
}