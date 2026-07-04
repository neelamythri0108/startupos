export async function askMarketing(message) {
  try {
    console.log("👉 INPUT:", message);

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
            role: "user",
            content: message,
          },
        ],
      }),
    });

    console.log("👉 STATUS:", res.status);

    const text = await res.text();
    console.log("👉 RAW RESPONSE:", text);

    const data = JSON.parse(text);

    if (!res.ok) {
      return `API ERROR: ${data?.error?.message || text}`;
    }

    console.log("👉 PARSED RESPONSE:", data);

    return data?.choices?.[0]?.message?.content || "❌ EMPTY choices";
  } catch (err) {
    console.log("👉 CATCH ERROR:", err);
    return "❌ NETWORK ERROR";
  }
}