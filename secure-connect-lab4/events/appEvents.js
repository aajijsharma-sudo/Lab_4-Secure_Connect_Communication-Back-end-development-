const EventEmitter = require('events');

class AppEmitter extends EventEmitter {}
const appEvents = new AppEmitter();

appEvents.on('userRegistered', (user) => {
  console.log(`[EVENT] New user registered: ${user.username} (${user.email})`);
});

appEvents.on('userLoggedIn', (user) => {
  console.log(`[EVENT] User logged in: ${user.username}`);
});

appEvents.on('noteCreated', (note) => {
  console.log(`[EVENT] Note "${note.title}" created by owner ${note.owner}`);
});

module.exports = appEvents;
