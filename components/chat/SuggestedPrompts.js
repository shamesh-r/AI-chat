import SuggestedPromptCard from "./SuggestedPromptCard";

export default function SuggestedPrompts({ prompts, onSelect }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
      {prompts.map((prompt) => (
        <SuggestedPromptCard
          key={prompt.id}
          {...prompt}
          onClick={() => onSelect(prompt.prompt)}
        />
      ))}
    </div>
  );
}
