import MessageBubble from "./MessageBubble";

export default function MessageList({
  messages,
  isGenerating,
  onRegenerate,
}) {
  const latestAssistantIndex = messages
    .map((message) => message.role)
    .lastIndexOf("assistant");

  return (
    <div className="flex flex-col gap-4 w-full max-w-[900px] mx-auto">
      {messages.map((message, index) => (
        <MessageBubble
          key={message.id}
          role={message.role}
          content={message.content}
          status={message.status}
          error={message.error}
          showActions={
            index === latestAssistantIndex &&
            index === messages.length - 1
          }
          isGenerating={isGenerating}
          onRegenerate={onRegenerate}
        />
      ))}
    </div>
  );
}
