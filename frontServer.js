require('dotenv').config();

const express = require('express');
const path = require('path');
const app = express();

const frontServer = {
  port: process.env.PORT || '4000',
  publicUrl: process.env.PUBLIC_URL || '',
};

app.use(frontServer.publicUrl, express.static(path.join(__dirname, 'build')));

app.get(frontServer.publicUrl + '/*', function (req, res) {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

console.log(JSON.stringify(frontServer));

app.listen(frontServer.port, () => {
  console.log(`Listenning to front server at port:${frontServer.port}`);
});
