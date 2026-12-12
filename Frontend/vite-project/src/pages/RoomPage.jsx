import { useEffect, useState, useRef, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { socket } from "../socket/socket";
import Navbar from "../components/common/Navbar";
import UsersPanel from "../components/room/UsersPanel";
import EditorBox from "../components/editor/EditorBox";
import LanguageSelector from "../components/compiler/LanguageSelector";
import RunButton from "../components/compiler/RunButton";
import OutputPanel from "../components/compiler/OutputPanel";
import InputPanel from "../components/compiler/InputPanel";
import ChatPanel from "../components/chat/ChatPanel";
import VoicePanel from "../components/voice/VoicePanel";
import useVoiceChat from "../hooks/useVoiceChat";
import axiosClient from "../utils/axiosClient";
import {
  Copy,
  Check,
  LogOut,
  Shield,
  Code2,
} from "lucide-react";

export default function RoomPage() {
  const [typingUser, setTypingUser] = useState("");
  const [code, setCode] = useState("// Start typing code collaboratively here...");
  const [language, setLanguage] = useState("javascript");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [runButton, setRunButton] = useState("Run");
  const [copied, setCopied] = useState(false);
  const [ownerUserId, setOwnerUserId] = useState("");
  const [myRole, setMyRole] = useState("viewer");

  const user = useSelector((state) => state.auth?.user);
  const navigate = useNavigate();
  const { roomId } = useParams();
  const username = user?.firstName || "Anonymous";
  const editorRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const canEdit = myRole === "admin" || myRole === "editor";

  const sessionId = useMemo(() => {
    let id = sessionStorage.getItem("session");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("session", id);
    }
    return id;
  }, []);

  // WebRTC Voice Chat Hook
  const {
    voiceUsers,
    voiceActive,
    handleStartVoice,
    handleJoinVoice,
    leaveVoice,
    toggleMute,
    connectionStates,
    remoteStreamsState,
    localStream,
    isMuted,
    isStarting,
    setIsStarting,
    isJoiningVoice,
  } = useVoiceChat({
    socket,
    roomId,
    user,
    username,
    sessionId,
  });

  // Socket Listeners
  useEffect(() => {
    socket.on("connect", () => {
      console.log("Connected to room socket:", socket.id);
    });

    socket.on("receive-code", ({ code, language }) => {
      setCode(code);
      if (language) setLanguage(language);
    });

    socket.on("receive-language", ({ language }) => {
      setLanguage(language);
    });

    socket.on("room-users", ({ users, ownerUserId }) => {
      setUsers(users);
      setOwnerUserId(ownerUserId);
      const me = users.find((u) => u.userId === user?._id);
      if (me) setMyRole(me.role);
    });

    socket.on("user-typing", (typingName) => setTypingUser(typingName));
    socket.on("user-stop-typing", () => setTypingUser(""));

    socket.on("receive-message", (newMessage) => {
      setMessages((prev) => [...prev, newMessage]);
    });

    socket.on("previous-messages", (oldMessages) => setMessages(oldMessages));

    socket.on("kicked", (msg) => {
      alert(msg);
      navigate("/join");
    });

    socket.on("join-denied", (msg) => {
      alert(msg);
      navigate("/join");
    });

    socket.on("receive-output", ({ output, language }) => {
      setOutput(output);
      if (language) setLanguage(language);
    });

    socket.on("system-message", (msg) => {
      setMessages((prev) => [...prev, { system: true, text: msg.text }]);
    });

    return () => {
      clearTimeout(typingTimeoutRef.current);
      socket.off("receive-code");
      socket.off("receive-language");
      socket.off("room-users");
      socket.off("user-typing");
      socket.off("user-stop-typing");
      socket.off("receive-message");
      socket.off("previous-messages");
      socket.off("kicked");
      socket.off("join-denied");
      socket.off("receive-output");
      socket.off("system-message");
    };
  }, [user?._id, navigate]);

  // Join Room Socket Event & Cleanup on unmount
  useEffect(() => {
    if (!roomId || !username || !user?._id) return;

    socket.emit("join-room", {
      room: roomId,
      username,
      userId: user._id,
      sessionId,
    });

    return () => {
      leaveVoice();
      socket.emit("leave-room", { room: roomId });
    };
  }, [roomId, username, user?._id, sessionId, leaveVoice]);

  function handleCodeChange(newCode) {
    if (newCode === undefined) return;
    setCode(newCode);

    socket.emit("code-change", { room: roomId, code: newCode, language });
    socket.emit("typing", { room: roomId, username });

    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stop-typing", { room: roomId, username });
    }, 600);
  }

  function handleLanguageChange(newLang) {
    setLanguage(newLang);
    socket.emit("language-change", {
      room: roomId,
      language: newLang,
      code,
    });
  }

  async function runCode() {
    try {
      setRunButton("Running...");
      const res = await axiosClient.post("/problem/run", {
        code,
        language,
        input,
      });
      const result = res.data && res.data[0];
      const out =
        result?.stdout ||
        result?.compile_output ||
        result?.stderr ||
        "Execution completed with no output.";
      socket.emit("share-output", { room: roomId, output: out, language });
      setOutput(out);
    } catch (err) {
      setOutput(
        err?.response?.data?.message ||
        "Execution Error: Failed to run code on compiler server."
      );
    } finally {
      setRunButton("Run");
    }
  }

  function sendMessage() {
    if (!message.trim()) return;
    socket.emit("send-message", { room: roomId, username, text: message });
    setMessage("");
  }

  function copyRoomId() {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function leaveRoom() {
    leaveVoice();
    socket.emit("leave-room", { room: roomId });
    navigate("/join");
  }

  function kickUser(targetUser) {
    socket.emit("kick-user", {
      room: roomId,
      targetSocketId: targetUser.socketId,
      targetUserId: targetUser.userId,
    });
  }

  return (
    <div className="relative min-h-screen bg-[#0d1117] bg-grid-pattern text-slate-100 selection:bg-sky-500 selection:text-slate-950 flex flex-col">
      {/* Top Navigation */}
      <Navbar />

      <div className="relative z-10 mx-auto w-full max-w-[1750px] flex-1 p-3 sm:p-4 flex flex-col gap-3">
        
        {/* Room Header Action Bar */}
        <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] px-4 py-2.5 shadow-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          
          {/* Left: Room Info & Role */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-mono text-slate-400">Workspace:</span>
              <span className="font-mono text-xs font-bold text-sky-400 bg-[#10141e] border border-[#263145] px-2.5 py-1 rounded-lg">
                #{roomId}
              </span>
            </div>

            <button
              onClick={copyRoomId}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                copied
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                  : "border border-[#263145] bg-[#10141e] text-slate-300 hover:border-sky-400 hover:text-sky-400"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  <span>Share</span>
                </>
              )}
            </button>

            {/* Role Badge */}
            <span
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold font-mono ${
                myRole === "admin"
                  ? "border-sky-500/30 bg-sky-500/10 text-sky-400"
                  : myRole === "editor"
                  ? "border-[#2b374e] bg-[#1a2232] text-slate-200"
                  : "border-[#222c3e] bg-[#10141e] text-slate-500"
              }`}
            >
              <Shield className="h-3 w-3" />
              <span>{myRole === "admin" ? "Host" : myRole === "editor" ? "Editor" : "Viewer"}</span>
            </span>

            {/* Live Typing Indicator */}
            {typingUser && (
              <span className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse"></span>
                <span>{typingUser} is typing...</span>
              </span>
            )}
          </div>

          {/* Right: Controls & Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {canEdit && (
              <LanguageSelector
                language={language}
                onChange={handleLanguageChange}
              />
            )}

            {canEdit && (
              <RunButton runButton={runButton} runCode={runCode} />
            )}

            <button
              onClick={leaveRoom}
              className="flex items-center gap-1.5 rounded-xl border border-[#263145] bg-[#10141e] px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-rose-500/50 hover:text-rose-400 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Leave Room</span>
            </button>
          </div>
        </div>

        {/* Main Work Area: Left Sidebar (Panels) & Right Editor Area */}
        <div className="flex flex-col lg:flex-row gap-3 flex-1 min-h-0">
          
          {/* Left Collaboration Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 flex flex-col gap-3">
            <UsersPanel
              users={users}
              typingUser={typingUser}
              ownerUserId={ownerUserId}
              myRole={myRole}
              currentUserId={user?._id}
              onKick={kickUser}
            />

            <VoicePanel
              onStartVoice={handleStartVoice}
              handleJoinVoice={handleJoinVoice}
              onLeaveVoice={leaveVoice}
              voiceActive={voiceActive}
              voiceUsers={voiceUsers}
              currentUserId={user?._id}
              sessionId={sessionId}
              connectionStates={connectionStates}
              remoteStreamsState={remoteStreamsState}
              localStream={localStream}
              isMuted={isMuted}
              toggleMute={toggleMute}
              isStarting={isStarting}
              setIsStarting={setIsStarting}
              isJoiningVoice={isJoiningVoice}
            />

            <ChatPanel
              messages={messages}
              message={message}
              setMessage={setMessage}
              sendMessage={sendMessage}
            />
          </aside>

          {/* Right Editor & Execution Console */}
          <main className="flex-1 min-w-0 flex flex-col gap-3">
            <EditorBox
              language={language}
              code={code}
              onChange={handleCodeChange}
              onMount={(editor) => (editorRef.current = editor)}
              canEdit={canEdit}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] p-3 shadow-xl">
                <InputPanel input={input} setInput={setInput} />
              </div>

              <div className="rounded-2xl border border-[#242d3e] bg-[#151b27] p-3 shadow-xl">
                <OutputPanel output={output} />
              </div>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}
