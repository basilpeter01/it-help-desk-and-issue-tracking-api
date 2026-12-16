const http = require('http');
const app = require('./src/app');
const { registerTicketListeners } = require('./src/events/ticketListeners');

const PORT = process.env.PORT || 3000;

registerTicketListeners();

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`IT Help Desk API listening on port ${PORT}`);
});

