import Icon from "../Icon";

export default function SuggestedPromptCard({ icon, title, description, iconClass, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass-panel inner-glow p-4 rounded-2xl flex items-start gap-4 text-left hover:bg-white/10 transition-all active:scale-[0.98] group"
    >
      <Icon
        name={icon}
        className={`${iconClass} group-hover:scale-110 transition-transform`}
      />
      <div>
        <p className="text-sm font-semibold text-on-surface mb-1">{title}</p>
        <p className="text-xs text-on-surface-variant opacity-60">{description}</p>
      </div>
    </button>
  );
}
