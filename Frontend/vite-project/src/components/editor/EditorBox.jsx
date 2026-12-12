import Editor from "@monaco-editor/react";

export default function EditorBox({
  language,
  code,
  onChange,
  onMount,
  canEdit,
}) {
  // Monaco mount hone par custom sleek developer dark theme with light-blue accents
  function handleEditorDidMount(editor, monaco) {
    monaco.editor.defineTheme("dev-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "6272a4", fontStyle: "italic" },
        { token: "keyword", foreground: "38bdf8", fontStyle: "bold" },
        { token: "string", foreground: "a5f3fc" },
        { token: "number", foreground: "7dd3fc" },
        { token: "type", foreground: "38bdf8" },
      ],
      colors: {
        "editor.background": "#121722",
        "editor.lineHighlightBackground": "#172030",
        "editorGutter.background": "#121722",
        "editorCursor.foreground": "#38bdf8",
        "editor.selectionBackground": "#1e3a5f",
        "editorLineNumber.foreground": "#3b4861",
        "editorLineNumber.activeForeground": "#38bdf8",
      },
    });
    monaco.editor.setTheme("dev-dark");

    if (onMount) onMount(editor);
  }

  return (
    <div className="w-full rounded-2xl border border-[#242d3e] bg-[#121722] shadow-2xl shadow-black/60 overflow-hidden">
      {/* Editor Header */}
      <div className="flex items-center justify-between border-b border-[#242d3e] bg-[#151c28] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-[#29354a]"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-[#29354a]"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-[#29354a]"></div>
          <span className="ml-2 font-mono text-xs font-semibold text-slate-300">
            main.{language === "javascript" ? "js" : language === "python" ? "py" : language === "cpp" ? "cpp" : "java"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {!canEdit && (
            <span className="rounded-md border border-[#2d3a52] bg-[#1a2333] px-2 py-0.5 text-[10px] font-semibold text-slate-400 font-mono">
              View Only
            </span>
          )}
          <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-400">
            {language}
          </span>
        </div>
      </div>

      {/* Monaco Container */}
      <div className="h-[460px] md:h-[580px] w-full relative bg-[#121722]">
        <Editor
          height="100%"
          width="100%"
          language={language}
          value={code}
          onChange={onChange}
          onMount={handleEditorDidMount}
          options={{
            readOnly: !canEdit,
            fontSize: 13.5,
            fontFamily:
              "'JetBrains Mono', 'Fira Code', Consolas, Monaco, monospace",
            minimap: { enabled: false },
            tabSize: 2,
            insertSpaces: true,
            wordWrap: "on",
            lineNumbers: "on",
            folding: true,
            automaticLayout: true,
            scrollBeyondLastLine: false,
            renderLineHighlight: "all",
            smoothScrolling: true,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            scrollbar: {
              vertical: "visible",
              horizontal: "visible",
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8,
              useShadows: false,
            },
            padding: { top: 14, bottom: 14 },
          }}
        />
      </div>
    </div>
  );
}
