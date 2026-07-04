export async function askHiring(message, type = "team") {
  try {
    const promptMap = {
      team: `
You are an AI Hiring Consultant for startups.

Give:
1. 👥 Team Structure
2. 🧑‍💻 Required Roles
3. 📌 Hiring Priority
4. 💡 Advice
      `,

      resume: `
You are an AI Resume Screener.

Your job:
- Evaluate resume quality
- Rate candidate out of 10
- Identify strengths and weaknesses
- Say if candidate is suitable for startup hiring

Respond in:
1. 📄 Summary
2. ⭐ Score (/10)
3. 👍 Strengths
4. 👎 Weaknesses
5. 🎯 Verdict (Hire / No / Maybe)
      `,

      interview: `
You are an AI Interview Question Generator.

Your job:
- Generate role-based interview questions
- Mix of easy, medium, hard
- Focus on real startup needs

Respond in:
1. 🎤 Easy Questions
2. ⚡ Medium Questions
3. 🔥 Hard Questions
4. 💡 Bonus Tips for Interviewer
      `,
    };

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openrouter/auto",
        messages: [
          {
            role: "system",
            content: promptMap[type],
          },
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const data = await res.json();

    return data?.choices?.[0]?.message?.content || "No response";
  } catch (err) {
    return "Hiring agent error";
  }
}