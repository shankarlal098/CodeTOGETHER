const { Server } = require("socket.io");
const {rooms , roomMessages , disconnectTimers} = require("./socketStore");
const registerUserInRoom = require("./handlers/roomHandler");
const registerEditorHandlers = require("./handlers/editorHandler");
const registerChatHandlers  = require("./handlers/chatHandler");
const registerModerationHandler = require("./handlers/moderationHandler");
const registerDisconnectHandler = require("./handlers/disconnectHandler");
const registerVoiceHandlers = require("./handlers/voiceHandler");

function initializeSocket(server){
    const rawOrigins = [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://codetogether-mu.vercel.app",
        process.env.CLIENT_URL,
    ].filter(Boolean);

    const allowedOrigins = rawOrigins.map((origin) => origin.replace(/\/$/, ""));

    const io = new Server(server,{
        cors:{
            origin: allowedOrigins,
            credentials: true
        }
    });
    io.on("connection", (socket) => { 
        registerUserInRoom(io, socket); 
        registerEditorHandlers(io, socket);
        registerChatHandlers(io, socket);
        registerModerationHandler(io, socket);
        registerDisconnectHandler(io, socket); 
        registerVoiceHandlers(io, socket);
    });
}

module.exports = initializeSocket;
