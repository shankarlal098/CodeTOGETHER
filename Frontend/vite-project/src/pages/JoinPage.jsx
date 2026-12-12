import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../components/common/Navbar";
import RoomJoin from "../components/room/RoomJoin";
import {
  History,
  Trash2,
  ArrowRight,
  Code2,
  Sparkles,
} from "lucide-react";

export default function JoinPage() {
  const [room, setRoom] = useState("");
  const [recentRooms, setRecentRooms] = useState([]);
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth?.user);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("code_together_recent_rooms");
      if (stored) {
        setRecentRooms(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load recent rooms", e);
    }
  }, []);

  const saveToRecent = (roomId) => {
    try {
      const filtered = recentRooms.filter((id) => id !== roomId);
      const updated = [roomId, ...filtered].slice(0, 5);
      setRecentRooms(updated);
      localStorage.setItem("code_together_recent_rooms", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const removeRecent = (roomId, e) => {
    e.stopPropagation();
    const updated = recentRooms.filter((id) => id !== roomId);
    setRecentRooms(updated);
    localStorage.setItem("code_together_recent_rooms", JSON.stringify(updated));
  };

  const clearAllRecents = () => {
    setRecentRooms([]);
    localStorage.removeItem("code_together_recent_rooms");
  };

  function joinRoom(customRoomId) {
    const targetRoom = customRoomId || room;
    if (!targetRoom || !targetRoom.trim()) return;
    const cleanId = targetRoom.trim();
    saveToRecent(cleanId);
    navigate(`/room/${cleanId}`);
  }

  function createRoom(generatedRoomId) {
    const targetRoom = generatedRoomId || Math.random().toString(36).substring(2, 8);
    saveToRecent(targetRoom);
    navigate(`/room/${targetRoom}`);
  }

  return (
    <div className="relative min-h-screen bg-[#0d1117] bg-grid-pattern text-slate-100 selection:bg-sky-500 selection:text-slate-950 flex flex-col">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 sm:px-6">
        
        {/* Header */}
        <div className="mb-8 text-center max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#242e42] bg-[#141a26] px-3 py-1 text-xs font-medium text-slate-300 mb-3 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400"></span>
            <span>Welcome back, {user?.firstName || "Developer"}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Real-Time Pair Programming
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
            Collaborate on code in real-time with Monaco IDE, low-latency audio, and multi-language compilation.
          </p>
        </div>

        {/* Action Grid: Room Join & Recent Rooms */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-8">
          
          {/* Left/Primary: Room Join / Create Card */}
          <div className="lg:col-span-7">
            <RoomJoin
              room={room}
              setRoom={setRoom}
              joinRoom={() => joinRoom(room)}
              createRoom={createRoom}
            />
          </div>

          {/* Right/Secondary: Recent Rooms */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] p-5 sm:p-6 shadow-2xl shadow-black/80">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-200">
                  <History className="h-4 w-4 text-sky-400" />
                  <span>Recent Workspaces</span>
                </div>
                {recentRooms.length > 0 && (
                  <button
                    onClick={clearAllRecents}
                    className="text-[11px] font-medium text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    Clear History
                  </button>
                )}
              </div>

              {recentRooms.length > 0 ? (
                <div className="space-y-2">
                  {recentRooms.map((roomId) => (
                    <div
                      key={roomId}
                      onClick={() => joinRoom(roomId)}
                      className="group flex items-center justify-between rounded-xl border border-[#222b3d] bg-[#111621] p-2.5 px-3 transition-all hover:border-sky-500/50 hover:bg-[#161d2b] cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1a2130] text-sky-400 font-mono text-xs font-semibold border border-[#26334a]">
                          #
                        </div>
                        <span className="font-mono text-xs font-semibold text-slate-300 group-hover:text-white truncate">
                          {roomId}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => removeRecent(roomId, e)}
                          className="rounded-lg p-1.5 text-slate-500 opacity-0 group-hover:opacity-100 hover:bg-[#252f44] hover:text-rose-400 transition-all"
                          title="Remove from history"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>

                        <span className="flex items-center gap-1 rounded-lg bg-[#1c2435] border border-[#273248] px-2 py-0.5 text-[11px] font-semibold text-slate-300 group-hover:border-sky-500/40 group-hover:text-sky-400 transition-all">
                          <span>Rejoin</span>
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center border border-dashed border-[#232c3e] rounded-xl bg-[#10141d]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#171e2c] text-slate-500 mb-2 border border-[#252f42]">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-medium text-slate-300">No recent workspaces</p>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-[200px]">
                    Joined and created rooms will be bookmarked here for 1-click access.
                  </p>
                </div>
              )}
            </div>

            {/* Pair Programming Banner */}
            <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] p-4 text-xs text-slate-400 shadow-md">
              <div className="flex items-center gap-2 font-semibold text-slate-200 mb-1">
                <Sparkles className="h-4 w-4 text-sky-400" />
                <span>Pair Programming Mode</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Invite team members or candidates to code together in real-time, execute live programs, and collaborate with WebRTC audio.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
