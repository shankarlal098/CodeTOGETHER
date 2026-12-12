import { useState } from "react";
import { ArrowRight, Copy, Check, Hash, Plus, RefreshCw, Link as LinkIcon } from "lucide-react";

export default function RoomJoin({
  room,
  setRoom,
  joinRoom,
  createRoom,
}) {
  const [instantRoomId, setInstantRoomId] = useState(() => generateCleanId());
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeTab, setActiveTab] = useState("join"); // "join" | "create"

  function generateCleanId() {
    const prefixes = ["team", "dev", "sync", "code", "pair", "core"];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const randomSuffix = Math.random().toString(36).substring(2, 6);
    return `${prefix}-${randomSuffix}`;
  }

  const handleRefreshInstantId = (e) => {
    e.stopPropagation();
    setInstantRoomId(generateCleanId());
  };

  const handleCopyInstantCode = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(instantRoomId);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  const handleCopyInviteLink = (e) => {
    e.stopPropagation();
    const link = `${window.location.origin}/room/${instantRoomId}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1500);
  };

  const handleCreateInstant = () => {
    if (createRoom) {
      createRoom(instantRoomId);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && room.trim()) {
      joinRoom();
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        const clean = text.includes("/room/") ? text.split("/room/")[1].split("?")[0] : text;
        setRoom(clean.trim());
      }
    } catch (e) {
      console.error("Paste failed", e);
    }
  };

  return (
    <div className="relative rounded-2xl border border-[#242d3e] bg-[#151b27] p-6 sm:p-7 shadow-2xl shadow-black/80">
      
      {/* Mode Switcher Tabs */}
      <div className="relative z-10 mb-6 flex rounded-xl border border-[#222b3d] bg-[#10151f] p-1">
        <button
          type="button"
          onClick={() => setActiveTab("join")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
            activeTab === "join"
              ? "bg-[#1c2436] text-sky-400 border border-sky-500/30 shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Hash className="h-3.5 w-3.5" />
          <span>Join Existing Room</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("create")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all ${
            activeTab === "create"
              ? "bg-[#1c2436] text-sky-400 border border-sky-500/30 shadow-sm"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Create New Room</span>
        </button>
      </div>

      {/* Tab 1: JOIN ROOM */}
      {activeTab === "join" && (
        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Room Code or Link
              </label>
              <button
                type="button"
                onClick={handlePaste}
                className="text-[11px] font-medium text-sky-400 hover:text-sky-300 transition-colors"
              >
                Paste from Clipboard
              </button>
            </div>

            <div className="relative flex items-center">
              <div className="pointer-events-none absolute left-3.5 flex items-center text-slate-500">
                <Hash className="h-4 w-4" />
              </div>

              <input
                type="text"
                placeholder="e.g. dev-4k2x or paste room URL"
                value={room}
                onKeyDown={handleKeyDown}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full rounded-xl border border-[#263145] bg-[#10141e] py-2.5 pl-10 pr-16 text-xs font-mono font-medium text-slate-100 placeholder:text-slate-600 outline-none transition-all focus:border-sky-400 focus:ring-1 focus:ring-sky-400/50"
              />

              {room && (
                <button
                  type="button"
                  onClick={() => setRoom("")}
                  className="absolute right-3 rounded-md bg-[#1b2333] border border-[#2b374e] px-2 py-0.5 text-[10px] font-medium text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">
              Enter any shared code to jump directly into your collaborative workspace.
            </p>
          </div>

          <button
            type="button"
            onClick={joinRoom}
            disabled={!room.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition-all hover:bg-sky-400 active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-sky-500/20"
          >
            <span>Enter Room</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Tab 2: CREATE INSTANT ROOM */}
      {activeTab === "create" && (
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Generated Room Code
              </label>
              <button
                type="button"
                onClick={handleRefreshInstantId}
                className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-sky-400 transition-colors"
                title="Generate another code"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Shuffle ID</span>
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#263145] bg-[#10141e] p-3 px-4">
              <span className="font-mono text-sm font-bold text-sky-400 tracking-wider">
                #{instantRoomId}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyInstantCode}
                  className="flex items-center gap-1.5 rounded-lg border border-[#283449] bg-[#18202e] px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:border-sky-500/40"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" />
                      <span>Code</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyInviteLink}
                  className="flex items-center gap-1.5 rounded-lg border border-[#283449] bg-[#18202e] px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:border-sky-500/40"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Link Copied</span>
                    </>
                  ) : (
                    <>
                      <LinkIcon className="h-3.5 w-3.5 text-slate-400" />
                      <span>Invite Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">
              Share this room code with teammates or friends for live pair programming.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCreateInstant}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-950 transition-all hover:bg-sky-400 active:scale-[0.99] shadow-md shadow-sky-500/20"
          >
            <Plus className="h-4 w-4" />
            <span>Launch Collaborative Room</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Feature Pills */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-[#222b3d] pt-4 text-[11px] text-slate-400 font-mono">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
          Monaco Editor
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400"></span>
          WebRTC Voice Chat
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
          Cloud Execution
        </span>
      </div>
    </div>
  );
}
