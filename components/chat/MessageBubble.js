"use client";

import { useState } from "react";
import Icon from "../Icon";
import MarkdownMessage from "./MarkdownMessage";

export default function MessageBubble({
  role,
  content,
  status,
  error,
  showActions,
  isGenerating,
  onRegenerate,
}) {
  const isUser = role === "user";
  const [copyState, setCopyState] = useState("idle");

  async function copyResponse() {
    try {
      await navigator.clipboard.writeText(content);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1600);
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div
      className={`flex w-full flex-col ${
        isUser ? "items-end" : "items-start"
      }`}
    >
      <div className="max-w-[80%]">
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed transition-all duration-200 ${
            isUser
              ? "bg-secondary-container/40 text-on-surface rounded-br-md whitespace-pre-wrap"
              : "glass-panel inner-glow text-on-surface rounded-bl-md"
          }`}
        >
          {isUser ? content : <MarkdownMessage content={content} />}

          {status === "streaming" && !content && (
            <span className="text-on-surface-variant">Starting response…</span>
          )}

          {error && (
            <div
              className="mt-3 border-t border-error/20 pt-3 text-xs text-error"
              role="alert"
            >
              {error}
            </div>
          )}
        </div>

        {showActions && status !== "streaming" && (
          <div className="mt-2 flex items-center gap-1 text-on-surface-variant">
            <button
              type="button"
              onClick={copyResponse}
              disabled={!content}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs transition-colors hover:bg-white/5 hover:text-primary-fixed disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon
                name={copyState === "copied" ? "check" : "content_copy"}
                className="text-sm"
              />
              {copyState === "copied"
                ? "Copied"
                : copyState === "error"
                  ? "Copy failed"
                  : "Copy response"}
            </button>
            <button
              type="button"
              onClick={onRegenerate}
              disabled={isGenerating}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs transition-colors hover:bg-white/5 hover:text-primary-fixed disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon name="refresh" className="text-sm" />
              Regenerate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
