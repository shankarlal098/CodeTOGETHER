import ChatMessage from "./ChatMessage";
import { useEffect, useRef } from "react";
import { MessageSquare, Send } from "lucide-react";

export default function ChatPanel({
  messages,
  message,
  setMessage,
  sendMessage,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="w-full h-[360px] lg:h-[400px] rounded-2xl border border-[#242d3e] bg-[#151b27] shadow-xl flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#242d3e] px-4 py-3 bg-[#18202e] shrink-0">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-sky-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Room Chat
          </h2>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          {messages.length} messages
        </span>
      </div>

      {/* Messages Feed */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 space-y-2 bg-[#10141e] scrollbar-thin"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 py-6">
            <MessageSquare className="h-6 w-6 text-slate-600 mb-1" />
            <p className="text-xs font-medium text-slate-400">No messages yet</p>
            <p className="text-[10px]">Chat with everyone in this room</p>
          </div>
        ) : (
          messages.map((msg, index) =>
            msg.system ? (
              <div
                key={index}
                className="my-1 text-center text-[10px] font-medium text-slate-400 bg-[#171f2d] py-0.5 px-2.5 rounded-full border border-[#242e42] w-fit mx-auto"
              >
                {msg.text}
              </div>
            ) : (
              <ChatMessage key={index} msg={msg} />
            )
          )
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-[#242d3e] bg-[#151b27] p-2.5 shrink-0">
        <div className="flex items-center gap-2 w-full">
          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 min-w-0 rounded-xl border border-[#263145] bg-[#10141e] px-3.5 py-2 text-xs text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400 focus:ring-1 focus:ring-sky-400/40"
          />

          <button
            onClick={sendMessage}
            disabled={!message.trim()}
            className="shrink-0 flex items-center justify-center rounded-xl bg-sky-500 p-2 px-3 text-xs font-bold text-slate-950 transition-all hover:bg-sky-400 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-sky-500/15"
            title="Send message"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
