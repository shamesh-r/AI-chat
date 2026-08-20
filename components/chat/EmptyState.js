import Icon from "../Icon";
import SuggestedPrompts from "./SuggestedPrompts";
import { suggestedPrompts } from "../../lib/mock-data";

export default function EmptyState({ projectName, onSelectPrompt }) {
  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[60vh] relative z-10">
      <div className="w-20 h-20 mb-6 glass-panel inner-glow rounded-3xl flex items-center justify-center shadow-xl">
        <Icon name="smart_toy" className="text-primary-fixed text-4xl" filled />
      </div>
      <h3 className="text-3xl md:text-5xl font-bold text-primary-fixed mb-4 text-center tracking-tight">
        Welcome to AI Assistant
      </h3>
      <p className="text-lg text-on-surface-variant opacity-60 mb-10 text-center max-w-lg">
        Unleash the power of {projectName} for research, coding, and creative
        generation. How can I help you today?
      </p>
      <SuggestedPrompts prompts={suggestedPrompts} onSelect={onSelectPrompt} />
    </div>
  );
}
