import Icon from "../Icon";
import { chatHistory } from "../../lib/mock-data";

function HistoryGroup({ label, items }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="px-4 py-2 text-on-surface-variant text-sm font-semibold opacity-50">
        {label}
      </p>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="flex items-center gap-4 text-on-surface-variant p-3 rounded-lg hover:bg-surface-container-high/40 transition-all cursor-pointer text-left"
        >
          <Icon name="chat_bubble_outline" className="text-sm" />
          <span className="truncate text-base">{item.title}</span>
        </button>
      ))}
    </div>
  );
}

export default function Sidebar({ projectName }) {
  const today = chatHistory.filter((item) => item.period === "today");
  const yesterday = chatHistory.filter((item) => item.period === "yesterday");

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-72 flex-col p-6 bg-surface-container/10 backdrop-blur-xl border-r border-outline-variant/20 z-50">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-primary-fixed mb-2">
          {projectName}
        </h1>
        <p className="text-on-surface-variant opacity-70">Pro Workspace</p>
      </div>

      <button
        type="button"
        className="flex items-center gap-4 bg-secondary-container/30 text-on-secondary-container rounded-lg p-4 mb-8 active:scale-95 transition-transform hover:bg-surface-container-high/40"
      >
        <Icon name="add_comment" />
        <span className="text-sm font-semibold tracking-wide">New Chat</span>
      </button>

      <nav className="flex-grow flex flex-col gap-2 overflow-y-auto chat-scroll">
        <div className="px-4 py-2">
          <span className="text-[10px] uppercase tracking-widest text-outline font-bold">
            History
          </span>
        </div>
        <HistoryGroup label="Today" items={today} />
        <div className="mt-4">
          <HistoryGroup label="Yesterday" items={yesterday} />
        </div>
      </nav>

      <div className="mt-auto pt-6 border-t border-outline-variant/10 flex flex-col gap-1">
        <button
          type="button"
          className="flex items-center gap-4 text-on-surface-variant p-3 rounded-lg hover:bg-surface-container-high/40 transition-all"
        >
          <Icon name="help_outline" />
          <span className="text-sm font-semibold tracking-wide">Help</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-4 text-on-surface-variant p-3 rounded-lg hover:bg-surface-container-high/40 transition-all"
        >
          <Icon name="settings" />
          <span className="text-sm font-semibold tracking-wide">Settings</span>
        </button>

        <div className="mt-4 p-4 bg-gradient-to-br from-primary-container/10 to-secondary-container/10 border border-primary/20 rounded-xl">
          <p className="text-sm font-semibold text-primary-fixed mb-2">
            Upgrade to Plus
          </p>
          <p className="text-[11px] text-on-surface-variant leading-tight mb-4">
            Unlock GPT-4 and advanced reasoning tools.
          </p>
          <button
            type="button"
            className="w-full py-2 px-4 primary-gradient text-on-primary rounded-lg text-xs font-semibold tracking-wide active:scale-95 transition-transform"
          >
            Get Started
          </button>
        </div>
      </div>
    </aside>
  );
}
