import { Users, Crown, Shield } from "lucide-react";

export default function UsersPanel({
  users,
  typingUser,
  ownerUserId,
  myRole,
  currentUserId,
  onKick,
}) {
  const onlineUsers = new Set(
    users
      .filter((user) => user.online)
      .map((user) => user.userId?.toString())
  ).size;

  const totalUsers = new Set(
    users.map((user) => user.userId?.toString())
  ).size;

  return (
    <div className="w-full rounded-2xl border border-[#242d3e] bg-[#151b27] shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#242d3e] px-4 py-3 bg-[#18202e]">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-sky-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Room Members
          </h2>
          <span className="rounded-md bg-[#10141e] border border-[#263145] px-1.5 py-0.5 text-[10px] font-mono text-slate-400">
            {totalUsers}
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 border border-emerald-500/20">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] font-semibold text-emerald-400 font-mono">
            {onlineUsers} Online
          </span>
        </div>
      </div>

      {/* Users List */}
      <div className="max-h-[220px] overflow-y-auto p-3 space-y-1.5 scrollbar-thin">
        {users.map((u) => {
          const isOwner = u.userId?.toString() === ownerUserId?.toString();
          const isMe = u.userId?.toString() === currentUserId?.toString();
          const canKick = myRole === "admin" && !isMe;

          return (
            <div
              key={u.sessionId || u.socketId || u.userId}
              className="group flex items-center justify-between rounded-xl border border-[#222b3d] bg-[#111622] p-2 px-3 transition-colors hover:border-[#2a374e] hover:bg-[#161d2c]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Status Dot */}
                <span
                  className={`h-2 w-2 rounded-full shrink-0 ${
                    u.online
                      ? "bg-emerald-400 shadow-[0_0_6px_#34d399]"
                      : "bg-slate-600"
                  }`}
                  title={u.online ? "Online" : "Offline / Reconnecting"}
                />

                <div className="min-w-0 flex items-center gap-1.5">
                  <span className="truncate text-xs font-medium text-slate-200">
                    {u.username}
                  </span>

                  {isMe && (
                    <span className="text-[10px] text-slate-500 font-mono">
                      (you)
                    </span>
                  )}

                  {isOwner ? (
                    <span className="inline-flex items-center gap-0.5 rounded border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.2 text-[9px] font-semibold text-sky-400 font-mono">
                      <Crown className="h-2.5 w-2.5" />
                      Host
                    </span>
                  ) : u.role === "editor" ? (
                    <span className="rounded border border-[#2b374e] bg-[#1a2333] px-1.5 py-0.2 text-[9px] font-medium text-slate-300 font-mono">
                      Editor
                    </span>
                  ) : (
                    <span className="rounded border border-[#222c3e] bg-[#10141e] px-1.5 py-0.2 text-[9px] font-medium text-slate-500 font-mono">
                      Viewer
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1 shrink-0">
                {canKick && (
                  <button
                    onClick={() => onKick(u)}
                    className="opacity-0 group-hover:opacity-100 flex items-center gap-1 rounded-md bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 text-[10px] font-medium text-rose-400 hover:bg-rose-500/20 transition-all"
                    title="Remove and ban user"
                  >
                    <span>Kick</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
