import { useRef } from "react";
import { Mic, MicOff, PhoneOff, Radio } from "lucide-react";

export default function VoicePanel({
  onStartVoice,
  handleJoinVoice,
  onLeaveVoice,

  voiceActive,
  voiceUsers,

  sessionId,
  connectionStates,

  remoteStreamsState,

  isMuted,
  toggleMute,
  isStarting,
  setIsStarting,
  isJoiningVoice
}) {
  const remoteAudioRefs = useRef(new Map());

  const isJoined = voiceUsers?.some(
    (voiceUser) => voiceUser.sessionId === sessionId
  );

  const states = Object.values(connectionStates || {});

  const isConnected =
    states.length > 0 &&
    states.every((state) => state === "connected");

  const isConnecting = states.some(
    (state) => state === "new" || state === "connecting"
  );

  const getInitial = (username) => {
    return username?.charAt(0)?.toUpperCase() || "?";
  };

  return (
    <div className="w-full rounded-2xl border border-[#242d3e] bg-[#151b27] shadow-xl overflow-hidden">
      {/* HEADER */}
      <div className="flex items-center justify-between border-b border-[#242d3e] px-4 py-3 bg-[#18202e]">
        <div className="flex items-center gap-2">
          <Mic className="h-4 w-4 text-sky-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Voice Stage
          </h2>
          {voiceActive && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400"></span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-[#10141e] border border-[#263145] px-2.5 py-0.5 text-[10px] font-mono text-slate-400">
          <span>{voiceActive ? `${voiceUsers?.length || 0} Connected` : "Inactive"}</span>
        </div>
      </div>

      {/* BODY */}
      <div className="p-3.5">
        {/* VOICE NOT STARTED */}
        {!voiceActive && (
          <div className="flex flex-col items-center py-2 text-center">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#111622] border border-[#263145] text-slate-400">
              <Radio className="h-5 w-5 text-sky-400" />
            </div>

            <p className="mb-3 text-[11px] text-slate-400 leading-snug">
              Start an encrypted WebRTC voice room for live audio chat.
            </p>

            <button
              onClick={onStartVoice}
              disabled={isStarting}
              className="w-full rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 transition-all hover:bg-sky-400 active:scale-[0.98] disabled:opacity-50 shadow-md shadow-sky-500/20"
            >
              {isStarting ? "Starting Stage..." : "🎙️ Start Voice Stage"}
            </button>
          </div>
        )}

        {/* VOICE ACTIVE */}
        {voiceActive && (
          <div className="space-y-3">
            {/* PARTICIPANTS */}
            <div>
              <div className="flex flex-wrap gap-2 max-h-[120px] overflow-y-auto p-1 scrollbar-thin">
                {voiceUsers?.map((voiceUser) => (
                  <div
                    key={voiceUser.sessionId}
                    className="flex items-center gap-1.5 rounded-lg border border-[#263145] bg-[#101520] px-2 py-1"
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-md bg-[#192231] text-[10px] font-bold text-sky-400">
                      {getInitial(voiceUser.username)}
                    </div>
                    <span className="max-w-[70px] truncate text-[11px] font-medium text-slate-300">
                      {voiceUser.username}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* REMOTE AUDIO ELEMENTS */}
            <div className="hidden">
              {Object.entries(remoteStreamsState || {}).map(
                ([targetSessionId, stream]) => (
                  <audio
                    key={targetSessionId}
                    autoPlay
                    playsInline
                    ref={(audio) => {
                      if (!audio) {
                        remoteAudioRefs.current.delete(targetSessionId);
                        return;
                      }
                      remoteAudioRefs.current.set(targetSessionId, audio);
                      if (audio.srcObject !== stream) {
                        audio.srcObject = stream;
                      }
                    }}
                  />
                )
              )}
            </div>

            {/* NOT JOINED */}
            {!isJoined && (
              <div className="border-t border-[#242d3e] pt-3">
                <button
                  onClick={handleJoinVoice}
                  disabled={isJoiningVoice}
                  className="w-full rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-950 transition-all hover:bg-sky-400 active:scale-[0.98] disabled:opacity-50 shadow-md shadow-sky-500/20"
                >
                  {isJoiningVoice ? "Connecting to Stage..." : "🔊 Join Voice Stage"}
                </button>
              </div>
            )}

            {/* JOINED CONTROLS */}
            {isJoined && (
              <div className="border-t border-[#242d3e] pt-2.5">
                {/* CONNECTION STATUS */}
                <div className="mb-2.5 flex items-center justify-between rounded-lg bg-[#10141e] px-2.5 py-1.5 border border-[#242d3e]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isConnected
                          ? "bg-emerald-400 shadow-[0_0_6px_#34d399]"
                          : isConnecting
                          ? "bg-sky-400 animate-ping"
                          : "bg-rose-500"
                      }`}
                    />
                    <span className="text-[10px] font-mono text-slate-300">
                      {isConnected
                        ? "Audio Live"
                        : isConnecting
                        ? "Connecting Peers..."
                        : "Waiting for peers"}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono text-slate-500">WebRTC Mesh</span>
                </div>

                {/* CONTROLS BUTTONS */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={toggleMute}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all active:scale-[0.98] ${
                      isMuted
                        ? "border-sky-500/30 bg-sky-500/10 text-sky-400 hover:bg-sky-500/20"
                        : "border-[#28344a] bg-[#111622] text-slate-200 hover:bg-[#182030]"
                    }`}
                  >
                    {isMuted ? (
                      <>
                        <MicOff className="h-3.5 w-3.5" />
                        <span>Unmute</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Mute</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={onLeaveVoice}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-400 transition-all hover:bg-rose-500/20 active:scale-[0.98]"
                  >
                    <PhoneOff className="h-3.5 w-3.5" />
                    <span>Leave</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
