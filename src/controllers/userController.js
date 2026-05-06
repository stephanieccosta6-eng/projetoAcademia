
import { db } from "../config/db.js";

export async function listar(req, res) {
  const [rows] = await db.query("SELECT * FROM usuarios");
  res.json(rows);
}

export async function criar(req, res) {
  const { nome, email, senha } = req.body;

  await db.query(
    "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
    [nome, email, senha]
  );

  res.json({ message: "Criado" });
}
