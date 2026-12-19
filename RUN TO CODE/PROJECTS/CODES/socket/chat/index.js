const express = require('express');
const { log } = require('node:console');
const { createServer } = require('node:http');
const { join } = require('node:path');
const { Server } = require('socket.io');

const app = express();
const server = createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'index.html'));
});

//to get all connected users
const getVisitors=()=>{
let clients=io.sockets.clients().connected;
let sockets=object.values(clients);
let users=sockets.map(s=>s.user);
return users;
}
//to display connected users
const emitVisitors=()=>{
    io.emit("visitors",getVisitors());
}


// socket a unique connection for that specific client
io.on('connection', (socket) => {
  console.log('a user connected');
  io.on('connection', (socket) => {
    socket.on('chat message', (msg) => {
      console.log('message: ' + msg);
    });
  });
//to adda new visitor we can use 
socket.on("new-visitor",user=>{
    console.log("new-visitor",user);
    socket.user=user;
    emitVisitors();
});
socket.on("disconnect",function(){
    console.log("user disconnected");
    emitVisitors();
});
});


server.listen(4000, () => {
  console.log('server running at http://localhost:4000');
});