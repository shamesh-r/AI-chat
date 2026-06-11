export default function MessageBubble({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap transition-all duration-200 ${
          isUser
            ? "bg-secondary-container/40 text-on-surface rounded-br-md"
            : "glass-panel inner-glow text-on-surface rounded-bl-md"
        }`}
      >
        {content}
      </div>
    </div>
  );
}
