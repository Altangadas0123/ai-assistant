"use client";

import { useState, type FormEvent } from "react";

type Message = { role: "user" | "assistant"; content: string };

const Home = () => {
  const [messages, setMessages] = useState<Message[]>([]); 
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); 
    const history: Message[] = [...messages, { role: "user", content: question }];

    setMessages([...history, { role: "assistant", content: "" }]);
    setQuestion("");
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) throw new Error("request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder(); // byte-ийг текст болгоно
      let answer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        // зөвхөн сүүлийн message-ийг шинэчилнэ
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (!answer) throw new Error("empty answer");
    } catch {
      // амжилтгүй асуултыг түүхээс хасаад, input руу буцаана
      setMessages(messages);
      setQuestion(question);
      setError("Алдаа гарлаа. Terminal-аа шалгана уу.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 16 }}>
      <h1>AI Assistant</h1>

      {messages.map((message, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            
            justifyContent: message.role === "user" ? "flex-end" : "flex-start",
          }}
        >
          <p
            style={{
              whiteSpace: "pre-wrap",
              maxWidth: "80%",
              padding: "8px 12px",
              borderRadius: 12,
              border: "1px solid gray",
            }}
          >
            {message.content || "Бодож байна..."}
          </p>
        </div>
      ))}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Асуултаа бичнэ үү..."
          rows={3}
          style={{ width: "100%", padding: 8, border: "1px solid gray" }}
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          style={{ padding: "8px 16px", border: "1px solid gray", cursor: "pointer" }}
        >
          Илгээх
        </button>
      </form>
    </main>
  );
};

export default Home;