export default function OnlineBadge() {
  return (
    <div className="flex items-center gap-2 px-2 py-1 bg-emerald-500/10 rounded-full">
      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
        Online
      </span>
    </div>
  );
}
