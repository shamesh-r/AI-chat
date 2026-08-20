"use client";

import { useRef } from "react";
import Icon from "../Icon";

export default function ChatInput({
  value,
  onChange,
  onSend,
  onStop,
  isGenerating,
}) {
  const textareaRef = useRef(null);

  function resize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 192)}px`;
  }

  function handleChange(e) {
    onChange(e.target.value);
    resize();
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  }

  return (
    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex justify-center pointer-events-none">
      <div className="max-w-[900px] w-full glass-panel inner-glow rounded-[2rem] p-1 glow-cyan transition-all pointer-events-auto shadow-2xl relative">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 hidden sm:flex items-center gap-4 px-6 py-2 bg-surface-container/80 backdrop-blur-md border border-white/5 rounded-full shadow-lg">
          <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
            <Icon name="bolt" className="text-xs" />
            Model: NeuroCore v4.2
          </span>
          <span className="w-px h-3 bg-white/10" />
          <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
            <Icon name="memory" className="text-xs" />
            128k Context
          </span>
        </div>

        <div className="flex items-end gap-2 px-2 py-1">
          <button
            type="button"
            className="p-3 text-on-surface-variant hover:text-primary-fixed transition-colors rounded-full hover:bg-white/5"
            aria-label="Attach file"
          >
            <Icon name="attach_file" />
          </button>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything..."
            rows={1}
            disabled={isGenerating}
            className="flex-grow bg-transparent border-none focus:ring-0 focus:outline-none text-on-surface text-base py-3 px-2 min-h-[56px] max-h-48 resize-none chat-scroll"
          />

          <div className="flex items-center gap-1 pb-2">
            <button
              type="button"
              className="p-3 text-on-surface-variant hover:text-primary-fixed transition-colors rounded-full hover:bg-white/5"
              aria-label="Voice input"
            >
              <Icon name="mic" />
            </button>
            {isGenerating ? (
              <button
                type="button"
                onClick={onStop}
                className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-on-error-container shadow-lg active:scale-95 transition-all hover:brightness-110"
                aria-label="Stop generating"
              >
                <Icon name="stop" filled />
              </button>
            ) : (
              <button
                type="button"
                onClick={onSend}
                disabled={!value.trim()}
                className="w-12 h-12 primary-gradient rounded-full flex items-center justify-center text-on-primary shadow-lg shadow-primary-container/20 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110"
                aria-label="Send message"
              >
                <Icon name="arrow_upward" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
