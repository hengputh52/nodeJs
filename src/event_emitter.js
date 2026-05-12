import EventEmitter from 'events'

class RoomManager extends EventEmitter {
  constructor() {
    super();
    this.rooms = new Map();
  }

  createRoom(roomId, hostName) {
    this.rooms.set(roomId, { hostName, participants: [hostName] });
    this.emit('room-created', { roomId, hostName }); // fire event
  }

  joinRoom(roomId, username) {
    const room = this.rooms.get(roomId);
    if (!room) { this.emit('error', new Error('Room not found')); return; }
    room.participants.push(username);
    this.emit('participant-joined', { roomId, username, count: room.participants.length });
  }
}

const manager = new RoomManager();

// Listen to events
manager.on('room-created', (data) => console.log("Room created:", data));
manager.on('participant-joined', (data) => console.log("Joined:", data));

manager.createRoom('room-1', 'Mengheng');
manager.joinRoom('room-1', 'Viewer1');
manager.joinRoom('room-1', 'Viewer2');