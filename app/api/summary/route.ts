import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json()

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.ANTHROPIC_API_KEY}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      console.error("Groq API error:", data)

      return NextResponse.json(
        {
          error:
            data?.error?.message ??
            data?.error ??
            "Groq API request failed.",
        },
        { status: response.status }
      )
    }

    const summary =
      data.choices?.[0]?.message?.content ??
      "Unable to generate summary."

    return NextResponse.json({ summary })
  } catch (error) {
    console.error("API route error:", error)

    return NextResponse.json(
      { error: "Something went wrong while generating the summary." },
      { status: 500 }
    )
  }
}