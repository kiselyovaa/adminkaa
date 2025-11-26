export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, phone, contactMethod, service, preferences } = body

    // Validate required fields
    if (!name || !phone || !contactMethod || !service) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const message = `
📋 *Новая заявка с сайта Aura*

👤 *Имя:* ${name}
📱 *Телефон:* ${phone}
💬 *Способ связи:* ${contactMethod}
🎨 *Услуга:* ${service}
${preferences ? `💭 *Пожелания:* ${preferences}` : ""}
    `.trim()

    const telegramUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "Markdown",
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to send message to Telegram")
    }

    return Response.json({ success: true, message: "Заявка успешно отправлена" }, { status: 200 })
  } catch (error) {
    console.error("Error:", error)
    return Response.json({ error: "Failed to process request" }, { status: 500 })
  }
}

export async function GET() {
  return Response.json({ message: "Feedback API endpoint" }, { status: 200 })
}
