import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export const POST = async (request: Request) => {
  try {
    const { messages } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "Асуултаа бичнэ үү." }, { status: 400 });
    }

    const stream = client.messages.stream({
      model: "claude-haiku-5-5", 
      max_tokens: 2000, 
      system: "You are a helpful assistant. Keep answers short.",
      messages, 
    });

    const encoder = new TextEncoder();

    const body = new ReadableStream({
      start: async (controller) => {
        try {
          for await (const event of stream) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
          controller.close();
        } catch (error) {
          console.error(error);
          controller.error(error);
        }
      },
      cancel: () => stream.abort(), 
    });

    return new Response(body, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (error) {
    console.error(error); 
    return Response.json({ error: "Алдаа гарлаа. Terminal-аа шалгана уу." }, { status: 500 });
  }
};