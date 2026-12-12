export default function ChatMessage({ msg }) {
  const initial = msg.username?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="rounded-xl border border-[#242e42] bg-[#131824] p-2.5 transition-colors hover:border-[#2d3a54]">
      {/* Header */}
      <div className="mb-1.5 flex items-center gap-2">
        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#1a2333] text-[10px] font-bold text-sky-400 border border-[#2a374f]">
          {initial}
        </div>

        <span className="text-xs font-semibold text-slate-200">
          {msg.username}
        </span>
      </div>

      {/* Message Text */}
      <p className="whitespace-pre-wrap break-words text-xs leading-relaxed text-slate-300 pl-7">
        {msg.text}
      </p>
    </div>
  );
}
