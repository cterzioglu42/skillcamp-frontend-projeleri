import { createServer } from "node:http";
import { Server } from "socket.io";

const http = createServer((_, res) => res.end("chat server"));
const io = new Server(http, { cors: { origin: process.env.CLIENT_ORIGIN ?? "*" } });

io.on("connection", (socket) => {
  socket.on("message", ({ name, text } = {}) => {
    if (typeof name !== "string" || typeof text !== "string") return;
    io.emit("message", { name: name.slice(0, 40), text: text.slice(0, 500) });
  });
});

const port = process.env.PORT ?? 4000;
http.listen(port, () => console.log(`Chat sunucusu ${port} portunda`));
