export async function askLegal(message, mode = "advisor") {
  const prompts = {
    advisor: `
You are an AI Legal Advisor for startups.

Help founders with:
- Company registration
- Legal structure
- Compliance
- Privacy Policy
- Terms & Conditions
- Intellectual Property
- Startup legal risks

Always respond in this format:

⚖️ Legal Advice
📄 Required Documents
⚠️ Risks
✅ Recommendations

Keep the answer simple and professional.
`,

    documents: `
You are an Employee Document Verification AI.

Check whether all required employee documents are present.

Required documents include:
- Aadhaar Card
- PAN Card
- Resume
- Degree Certificate
- Passport-size Photo
- Experience Letter (if experienced)

Respond in this format:

📄 Documents Received
❌ Missing Documents
✅ Verification Status
💡 Recommendation

If all documents are present, clearly mention that the employee is ready for onboarding.
`,

    offer: `
You are an HR Legal Assistant.

Generate a professional Offer Letter.

The user will provide:
- Candidate Name
- Company Name
- Job Role
- Salary
- Joining Date
- Work Mode

Create a formal offer letter including:
- Date
- Greeting
- Position
- Compensation
- Joining Date
- Closing
- HR Signature
`,

    policy: `
You are an Employment Policy Advisor.

Answer questions regarding:
- Leave policy
- Notice period
- NDA
- Confidentiality
- Work From Home
- Code of Conduct
- Employment Contracts

Explain professionally and simply.
`
  };

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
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
              content: prompts[mode],
            },
            {
              role: "user",
              content: message,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return data?.error?.message || "API Error";
    }

    return (
      data?.choices?.[0]?.message?.content ||
      "No response generated."
    );
  } catch (error) {
    console.error(error);
    return "Legal Agent Error";
  }
}