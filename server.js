const express = require('express');
const os = require('os');


const app = express();
const port = 3000;

function heavyComputation(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    Math.sqrt(Math.random());
  }
}

app.get('/', (req, res) => {
  const hostname = os.hostname();
  console.log(`Request en pod: ${hostname}`);
  
  heavyComputation(1000);       // Simula una tarea pesada en milisegundos

  res.send(`OK desde ${hostname}`);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});


