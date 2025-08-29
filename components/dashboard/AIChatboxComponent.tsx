"use client";

import { useEffect, useRef, useState } from "react";
import { IoSend } from "react-icons/io5";
import { AiOutlineLoading } from "react-icons/ai";

const AIChatboxComponent = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [geminiResponse, setGeminiResponse] = useState("");
  const promptRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (promptRef.current) promptRef.current.focus();
  }, []);

  async function handleAsk(customPrompt?: string) {
    const input = customPrompt || prompt;
    if (!input.trim()) return;

    setGeminiResponse("");
    setLoading(true);
    setPrompt("");

    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: input }),
    });

    const reader = res.body!.getReader();
    const decoder = new TextDecoder();
    let text = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      setGeminiResponse(text);
    }

    setLoading(false);
  }

  return (
    <div className="col-start-9 col-end-13 row-start-1 row-end-6 h-full rounded-md border p-4 flex flex-col bg-white shadow-sm">
      {/* Response Box */}
      <ContentBox geminiResponse={geminiResponse} />

      {/* Quick Prompts */}
      <div className="flex gap-2 mt-2 mb-3 flex-wrap">
        {["Add calendar event", "Add post reminder", "Summarize this"].map(
          (p) => (
            <button
              key={p}
              onClick={() => handleAsk(p)}
              className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition"
            >
              {p}
            </button>
          )
        )}
      </div>

      {/* Input Box */}
      <div className="flex items-center gap-2 border rounded-lg px-4 py-2">
        <input
          type="text"
          ref={promptRef}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
          placeholder="Ask Gemini..."
          className="outline-none text-neutral-800 placeholder:text-neutral-400 flex-1 py-2"
        />
        {!loading && prompt && (
          <IoSend
            size={25}
            className="text-blue-500 hover:text-blue-600 cursor-pointer"
            onClick={() => handleAsk()}
          />
        )}
        {loading && (
          <AiOutlineLoading size={25} className="text-gray-500 animate-spin" />
        )}
      </div>
    </div>
  );
};

function ContentBox({ geminiResponse }: { geminiResponse: string }) {
  return (
    <div className="flex-1 mb-4 overflow-y-auto custom-scrollbar rounded-xl p-3 text-gray-800 bg-gray-50 shadow-inner">
      {geminiResponse ? (
        <p className="whitespace-pre-wrap">{geminiResponse}</p>
      ) : (
        <p className="text-gray-400 text-sm text-center mt-4">
          No response yet. Try asking something!
        </p>
      )}
    </div>
  );
}

export default AIChatboxComponent;
