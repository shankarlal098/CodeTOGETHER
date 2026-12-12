import { Terminal } from "lucide-react";

export default function InputPanel({ input, setInput }) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-sky-400" />
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
            Standard Input (stdin)
          </h2>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">Optional</span>
      </div>

      <div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter test inputs here..."
          className="h-[110px] w-full resize-none rounded-xl border border-[#263145] bg-[#10141e] p-2.5 font-mono text-xs text-slate-200 placeholder:text-slate-600 outline-none transition-colors focus:border-sky-400 focus:ring-1 focus:ring-sky-400/40 scrollbar-thin"
        />
      </div>
    </div>
  );
}
