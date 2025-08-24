"use client";

import { useState, useEffect } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    { role: "system", content: "You are a helpful assistant." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);


  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");
    setLoading(true);

    
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "This is a sample AI response." },
      ]);
      setLoading(false);
    }, 1200);
  };

  return (
    <>
      {/* Big pulsing chat button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 flex items-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-3 shadow-lg z-50 animate-pulse"
          aria-label="Open chatbot"
          title="Chat with us"
        >
          <span className="text-2xl">💬</span>
          <span className="font-semibold text-lg select-none">Chat with us</span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 max-h-[480px] bg-white rounded-lg shadow-lg flex flex-col z-50">
          {/* Header */}
          <div className="flex justify-between items-center bg-blue-600 text-white p-3 rounded-t-lg">
            <h3 className="text-lg font-semibold select-none">Chatbot</h3>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              title="Close chatbot"
              className="text-white text-xl font-bold hover:text-gray-300"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {messages
              .filter((msg) => msg.role !== "system")
              .map((msg, idx) => (
                <div
                  key={idx}
                  className={`rounded px-3 py-2 max-w-[75%] ${
                    msg.role === "user"
                      ? "bg-blue-100 self-end text-right"
                      : "bg-gray-200 self-start text-left"
                  }`}
                >
                  {msg.content}
                </div>
              ))}
            {loading && (
              <div className="text-gray-500 italic text-sm">Typing...</div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-gray-300 flex gap-2">
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded px-3 py-2 outline-none"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-blue-600 text-white px-4 rounded disabled:bg-blue-300"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
