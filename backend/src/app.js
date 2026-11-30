import express from "express";
import { postsRoutes } from "./routes/posts.js";
import { userRoutes } from "./routes/users.js";
import bodyParser from "body-parser";
import cors from "cors";
import { createServer } from "node:http";
import { Server } from "socket.io";

//Express Setup
const app = express();
app.use(bodyParser.json());
app.use(cors());
postsRoutes(app);
userRoutes(app);
app.get("/", (req, res) => {
  res.send("Hello from Express Nodemon!");
});

//Socket Setup
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "https://supreme-xylophone-w5grgjvg9w9f5v6j-5173.app.github.dev",
    methods: ["GET", "POST"],
  },
});
io.on("connection", (socket) => {
  console.log("user connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("user disconnected:", socket.id);
  });
});
export { server as app };
