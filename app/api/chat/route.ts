export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: Array<{ role: string; content: string }> } = await req.json()

  // Get the last user message
  const lastMessage = messages[messages.length - 1]?.content || ""

  // Mock response based on common queries
  const mockResponse = `Thank you for your question about "${lastMessage.substring(0, 50)}...". 

As Persi, I can help you with:
- Creating and managing RFPs (Requests for Proposals)
- Reviewing and evaluating law firms
- Price benchmarking for legal services
- Managing legal procurement workflows

This is a design demonstration. In production, I would provide detailed, actionable insights based on your specific needs.`

  // Return a streaming response that mimics the AI SDK format
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      // Send the mock response in chunks to simulate streaming
      const chunks = mockResponse.split(" ")
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(`0:"${chunk} "\n`))
        await new Promise((resolve) => setTimeout(resolve, 30)) // Simulate typing delay
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Vercel-AI-Data-Stream": "v1",
    },
  })
}
