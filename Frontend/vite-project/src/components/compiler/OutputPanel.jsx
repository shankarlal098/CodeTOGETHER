import { Terminal } from "lucide-react";

export default function OutputPanel({ output }) {
  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-sky-400" />
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
            Execution Console
          </h2>
        </div>
        <span className="text-[10px] text-slate-500 font-mono">Stdout / Stderr</span>
      </div>

      <div>
        <pre className="min-h-[110px] max-h-[220px] overflow-auto rounded-xl border border-[#263145] bg-[#10141e] p-2.5 font-mono text-xs text-sky-300 whitespace-pre-wrap leading-relaxed scrollbar-thin">
          {output || "Run code to view compilation output..."}
        </pre>
      </div>
    </div>
  );
}
