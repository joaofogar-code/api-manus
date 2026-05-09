const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

let posts = [];

io.on("connection", (socket) => {

    console.log("Novo usuário");

    socket.emit("all_posts", posts);

});

app.post("/post", (req, res) => {

    const novoPost = {
        titulo: req.body.titulo,
        texto: req.body.texto
    };

    posts.unshift(novoPost);

    io.emit("new_post", novoPost);

    res.json({
        success: true
    });

});

server.listen(3000, () => {
    console.log("Servidor rodando");
});