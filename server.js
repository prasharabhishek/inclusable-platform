// server.js

const app = require('./app');

const PORT = process.env.PORT || 3001;
//const HOST = '54.252.205.238';
const HOST = 'localhost';


app.listen(PORT, () => {
  console.log(`🚀 Server running on http://${HOST}:${PORT}`);
});
