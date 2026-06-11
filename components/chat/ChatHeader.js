import OnlineBadge from "./OnlineBadge";
import Icon from "../Icon";

export default function ChatHeader() {
  return (
    <header className="flex justify-between items-center px-4 md:px-12 w-full h-16 bg-surface/5 backdrop-blur-md border-b border-outline-variant/10 z-40 shrink-0">
      <div className="flex items-center gap-3">
        <h2 className="text-xl md:text-2xl text-primary-fixed tracking-tight font-medium">
          AI Assistant
        </h2>
        <OnlineBadge />
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold text-primary-fixed border-b-2 border-primary-fixed pb-1">
            Models
          </a>
          <a href="#" className="text-sm font-semibold text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
            Plugins
          </a>
          <a href="#" className="text-sm font-semibold text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
            Memory
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="text-on-surface-variant hover:text-primary-fixed transition-colors"
            aria-label="Notifications"
          >
            <Icon name="notifications" />
          </button>
          <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant/30 flex items-center justify-center overflow-hidden">
            <Icon name="person" className="text-on-surface-variant text-sm" />
          </div>
        </div>
      </div>
    </header>
  );
}
