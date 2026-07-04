export async function askAI(systemPrompt, userPrompt) {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
       model: "poolside/laguna-xs.2:free",
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
      }),
    });

    const data = await response.json();

    console.log("OpenRouter Response:", data);

    if (!response.ok) {
      return `Error: ${data.error?.message || "Request failed"}`;
    }

    if (!data.choices || !data.choices.length) {
      return "No AI response received.";
    }

    return data.choices[0].message.content;
  } catch (error) {
    console.error(error);
    return "Error: " + error.message;
  }
}