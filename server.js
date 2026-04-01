const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
const path = require('path');

const PORT = process.env.PORT || 3000;

// Serve your HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Store player data in memory
const players = {};

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Create a new player entry
    players[socket.id] = {
        id: socket.id,
        x: 0,
        y: 0,
        z: 0,
        ry: 0,
        name: "Guest"
    };

    // Send the current players list to the new player
    socket.emit('currentPlayers', players);

    // Notify others that a new player has joined
    socket.broadcast.emit('newPlayer', players[socket.id]);

    // Handle Movement
    socket.on('playerMovement', (movementData) => {
        if (players[socket.id]) {
            players[socket.id].x = movementData.x;
            players[socket.id].y = movementData.y;
            players[socket.id].z = movementData.z;
            players[socket.id].ry = movementData.ry;
            // Broadcast movement to everyone except the sender
            socket.broadcast.emit('playerMoved', players[socket.id]);
        }
    });

    // Handle Name Updates
    socket.on('updateName', (newName) => {
        if (players[socket.id]) {
            players[socket.id].name = newName;
            socket.broadcast.emit('nameUpdate', {
                id: socket.id,
                name: newName
            });
        }
    });

    // Handle Chat Messages
    socket.on('chatMessage', (msg) => {
        if (players[socket.id]) {
            io.emit('chatMessage', {
                id: socket.id,
                name: players[socket.id].name,
                msg: msg
            });
        }
    });

    // Handle Disconnection
    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
        delete players[socket.id];
        io.emit('playerDisconnected', socket.id);
    });
});

http.listen(PORT, () => {
    console.log(`Forest World running on http://localhost:${PORT}`);
});

// Inside server.js
socket.on('updateAppearance', (data) => {
    // Attach the player's ID so everyone knows WHO changed
    data.id = socket.id;
    // Send it to everyone else
    socket.broadcast.emit('updatePlayerAppearance', data);
});
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const { Server } = require("socket.io"); // New import style

// Configure Socket.io with CORS for modern versions
const io = new Server(http, {
  cors: {
    origin: "*", // In production, replace with your specific app protocol/URL
    methods: ["GET", "POST"]
  }
});

const path = require('path');
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '/')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const players = {};

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    players[socket.id] = {
        id: socket.id,
        x: 0, y: 0, z: 0, ry: 0,
        name: "Guest",
        colors: { body: '#111111', head: '#FFFF00', hat: '#ff0000' },
        hatStyle: 'none'
    };

    socket.emit('currentPlayers', players);
    socket.broadcast.emit('newPlayer', players[socket.id]);

    // ... (rest of your movement and chat logic remains largely the same)
});

http.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
