import Anthropic from "@anthropic-ai/sdk";

// ANTHROPIC_API_KEY-г .env.local-оос автоматаар уншина
const client = new Anthropic();

export const POST = async (request: Request) => {
  try {
    const { question } = await request.json();

    if (typeof question !== "string" || !question.trim()) {
      return Response.json({ error: "Асуултаа бичнэ үү." }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-haiku-5-5", // хамгийн хямд model
      max_tokens: 2000, // хариултын дээд хэмжээ
      system: "You are a helpful assistant. Keep answers short.",
      messages: [{ role: "user", content: question }],
    });

    // content нь block-уудын жагсаалт, бидэнд зөвхөн text хэрэгтэй
    const answer = message.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("");

    return Response.json({ answer });
  } catch (error) {
    console.error(error); // алдааг terminal дээр харна
    return Response.json({ error: "Алдаа гарлаа. Terminal-аа шалгана уу." }, { status: 500 });
  }
};