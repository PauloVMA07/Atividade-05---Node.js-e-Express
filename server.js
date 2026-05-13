const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

const feedbacks = [];

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/feedbacks/enviar', (req, res) => {
  const { nome, comentario } = req.body;
  feedbacks.push({ nome, comentario });
  res.redirect('/?pagina=lista');
});

app.get('/feedbacks/lista', (req, res) => {
  res.redirect('/?pagina=lista');
});

app.post('/feedbacks/remover', (req, res) => {
  const index = parseInt(req.body.index);
  feedbacks.splice(index, 1);
  res.redirect('/?pagina=lista');
});

app.get('/feedbacks/dados', (req, res) => {
  res.json(feedbacks);
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});