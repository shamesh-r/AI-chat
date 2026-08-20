"use client";

import { useEffect, useRef, useState } from "react";
import { getProjectName } from "../../lib/config";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import EmptyState from "./EmptyState";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";

let messageId = 0;

function createMessage(role, content, status = "complete") {
  messageId += 1;
  return { id: String(messageId), role, content, status };
}

export default function ChatApp() {
  const projectName = getProjectName();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const scrollRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isGenerating]);

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  async function generateResponse(contextMessages) {
    if (abortControllerRef.current) return;

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsGenerating(true);

    let assistantMessage;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: contextMessages.map(({ role, content }) => ({
            role,
            content,
          })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || "The chat request failed");
      }

      if (!response.body) {
        throw new Error("The chat response did not contain a stream");
      }

      assistantMessage = createMessage("assistant", "", "streaming");
      setMessages((prev) => [...prev, assistantMessage]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let receivedDone = false;

      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        if (done && buffer.trim()) {
          lines.push(buffer);
          buffer = "";
        }

        for (const line of lines) {
          if (!line.trim()) continue;

          let event;
          try {
            event = JSON.parse(line);
          } catch {
            throw new Error("The server returned an invalid stream event");
          }

          if (event.type === "delta" && typeof event.content === "string") {
            setMessages((prev) =>
              prev.map((message) =>
                message.id === assistantMessage.id
                  ? {
                      ...message,
                      content: message.content + event.content,
                    }
                  : message,
              ),
            );
          } else if (event.type === "error") {
            throw new Error(event.message || "The response was interrupted");
          } else if (event.type === "done") {
            receivedDone = true;
          }
        }

        if (done) break;
      }

      if (!receivedDone) {
        throw new Error("The response ended unexpectedly");
      }

      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantMessage.id
            ? { ...message, status: "complete" }
            : message,
        ),
      );
    } catch (error) {
      const wasAborted = controller.signal.aborted;
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unable to generate a response.";

      if (!wasAborted) {
        console.error("Unable to send message:", error);
      }

      if (assistantMessage) {
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantMessage.id
              ? {
                  ...message,
                  content:
                    message.content ||
                    (wasAborted ? "Generation stopped." : ""),
                  status: wasAborted ? "stopped" : "error",
                  error: wasAborted
                    ? undefined
                    : errorMessage,
                }
              : message,
          ),
        );
      } else {
        setMessages((prev) => [
          ...prev,
          {
            ...createMessage(
              "assistant",
              wasAborted ? "Generation stopped." : "",
              wasAborted ? "stopped" : "error",
            ),
            error: wasAborted
              ? undefined
              : errorMessage,
          },
        ]);
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setIsGenerating(false);
      }
    }
  }

  function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed || isGenerating || abortControllerRef.current) return;

    const userMessage = createMessage("user", trimmed);
    const contextMessages = [...messages, userMessage];
    setMessages(contextMessages);
    setInput("");
    generateResponse(contextMessages);
  }

  function stopGeneration() {
    abortControllerRef.current?.abort();
  }

  function regenerateResponse() {
    if (
      isGenerating ||
      abortControllerRef.current ||
      messages.at(-1)?.role !== "assistant"
    ) {
      return;
    }

    const contextMessages = messages.slice(0, -1);
    setMessages(contextMessages);
    generateResponse(contextMessages);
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
              <MessageList
                messages={messages}
                isGenerating={isGenerating}
                onRegenerate={regenerateResponse}
              />
              {isGenerating && messages.at(-1)?.role !== "assistant" && (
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
          onStop={stopGeneration}
          isGenerating={isGenerating}
        />
      </main>
    </div>
  );
}
