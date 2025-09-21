const express = require("express");
const app = express();
app.use(express.json());

let usuarios = [];

app.post("/create", (req, res) => {
  const { nome, email } = req.body;
  const novoUsuario = { id: usuarios.length + 1, nome, email };
  usuarios.push(novoUsuario);
  res.json(novoUsuario);
});

app.get("/read", (req, res) => {
  res.json(usuarios);
});

app.get("/read/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);
  if (!usuario) return res.status(404).json({ erro: "Usuário não encontrado" });
  res.json(usuario);
});

app.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ erro: "Usuário não encontrado" });
  usuarios[index] = { ...usuarios[index], ...req.body };
  res.json(usuarios[index]);
});

app.delete("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = usuarios.findIndex(u => u.id === id);
  if (index === -1) return res.status(404).json({ erro: "Usuário não encontrado" });
  usuarios.splice(index, 1);
  res.json({ mensagem: "Usuário deletado com sucesso" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});