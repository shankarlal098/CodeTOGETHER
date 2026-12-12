import { Play } from "lucide-react";

export default function RunButton({ runButton, runCode }) {
  const isRunning = runButton === "Running...";

  return (
    <button
      onClick={runCode}
      disabled={isRunning}
      className="flex items-center gap-1.5 rounded-xl bg-[#2cbb5d] hover:bg-[#28a745] active:scale-95 px-3.5 py-1.5 text-xs font-bold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-[#2cbb5d]/20"
      title="Compile & Run Code (Judge0)"
    >
      {isRunning ? (
        <span className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : (
        <Play className="h-3.5 w-3.5 fill-white" />
      )}
      <span>{runButton}</span>
    </button>
  );
}
