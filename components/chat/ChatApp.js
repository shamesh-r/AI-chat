"use client";

import { useEffect, useRef, useState } from "react";
import { getProjectName } from "../../lib/config";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import EmptyState from "./EmptyState";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";

let messageId = 0;

function createMessage(role, content) {
  messageId += 1;
  return { id: String(messageId), role, content };
}

export default function ChatApp() {
  const projectName = getProjectName();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  async function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setIsTyping(true);
    const userMessage = createMessage("user", trimmed);
    const requestMessages = [...messages, userMessage];
    setMessages(requestMessages);
    setInput("");

    let assistantMessage;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: requestMessages.map(({ role, content }) => ({
            role,
            content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("The chat request failed");
      }

      if (!response.body) {
        throw new Error("The chat response did not contain a stream");
      }

      assistantMessage = createMessage("assistant", "");
      setMessages((prev) => [...prev, assistantMessage]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const content = decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantMessage.id
              ? { ...message, content: message.content + content }
              : message,
          ),
        );
      }
    } catch (error) {
      console.error("Unable to send message:", error);
      const errorText = "Sorry, I could not generate a response.";

      if (assistantMessage) {
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantMessage.id
              ? { ...message, content: message.content || errorText }
              : message,
          ),
        );
      } else {
        setMessages((prev) => [
          ...prev,
          createMessage("assistant", errorText),
        ]);
      }
    } finally {
      setIsTyping(false);
    }
  }

  const hasMessages = messages.length > 0;

  return (
    <div className="flex h-screen bg-surface text-on-surface overflow-hidden">
      <Sidebar projectName={projectName} />

      <main className="flex flex-col flex-1 lg:ml-72 h-screen relative">
        <ChatHeader />

        <div
          ref={scrollRef}
          className="flex-grow overflow-y-auto px-4 md:px-6 chat-scroll relative pb-40"
        >
          {hasMessages ? (
            <div className="py-8">
              <MessageList messages={messages} />
              {isTyping && messages.at(-1)?.role !== "assistant" && (
                <div className="flex justify-start w-full max-w-[900px] mx-auto mt-4">
                  <div className="glass-panel inner-glow rounded-2xl rounded-bl-md px-4 py-3">
                    <span className="flex gap-1">
                      <span className="w-2 h-2 bg-primary-fixed-dim rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-primary-fixed-dim rounded-full animate-bounce [animation-delay:0.15s]" />
                      <span className="w-2 h-2 bg-primary-fixed-dim rounded-full animate-bounce [animation-delay:0.3s]" />
                    </span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <EmptyState
              projectName={projectName}
              onSelectPrompt={sendMessage}
            />
          )}
        </div>

        <ChatInput
          value={input}
          onChange={setInput}
          onSend={() => sendMessage(input)}
          disabled={isTyping}
        />
      </main>
    </div>
  );
}
