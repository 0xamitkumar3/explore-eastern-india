
import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  X,
  Send,
  LoaderCircle,
  Plus,
} from "lucide-react";

import chatbotService from "../../services/chatbotService";
import ChatMessage from "./ChatMessage";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [conversationId, setConversationId] = useState(
    () => crypto.randomUUID()
  );

  const messagesEndRef = useRef(null);

  const welcomeMessage = {
    role: "assistant",
    content:
      "Namaste! Welcome to Explore Eastern India. I'm your AI tourism assistant. How can I help you explore Bihar?",
  };

  const suggestedQuestions = [
    "Explore religious places in Bihar",
    "Tell me about Bodh Gaya",
    "Plan a 2-day Bihar trip",
    "Explore historical destinations",
  ];

  const [messages, setMessages] = useState([welcomeMessage]);

  // Automatic scrolling
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [messages, loading, isOpen]);

  // New conversation
  const startNewConversation = () => {
    if (loading) return;

    setConversationId(crypto.randomUUID());
    setMessages([welcomeMessage]);
    setMessage("");
  };

  // Send message
  const submitMessage = async (userMessage) => {
    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await chatbotService.sendChatMessage(
        conversationId,
        userMessage
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.reply,
        },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I'm unable to respond right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle input form
  const sendMessage = (e) => {
    e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || loading) return;

    submitMessage(userMessage);
  };

  // Handle suggested question click
  const handleSuggestionClick = (question) => {
    submitMessage(question);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xl transition hover:scale-110 hover:bg-emerald-700"
          aria-label="Open tourism chatbot"
        >
          <MessageCircle size={27} />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[520px] w-[350px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-emerald-700 p-4 text-white">
            <div>
              <h3 className="font-semibold">
                Explore Eastern India
              </h3>
              <p className="text-xs text-emerald-100">
                AI Tourism Assistant
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={startNewConversation}
                disabled={loading}
                title="Start a new conversation"
                aria-label="New conversation"
                className="rounded-full p-2 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={20} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="rounded-full p-2 transition hover:bg-emerald-600"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
            {messages.map((msg, index) => (
              <ChatMessage
                key={index}
                message={msg}
              />
            ))}

            {/* Suggested Questions */}
            {messages.length === 1 && !loading && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-gray-500">
                  SUGGESTED QUESTIONS
                </p>

                <div className="flex flex-col gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(question)}
                      className="rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-left text-sm text-gray-700 shadow-sm transition hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
                  <LoaderCircle
                    size={16}
                    className="animate-spin"
                  />
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about Bihar tourism..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            />

            <button
              type="submit"
              disabled={!message.trim() || loading}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={17} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default Chatbot;
