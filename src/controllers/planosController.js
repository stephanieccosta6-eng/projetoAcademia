
import { db } from "../config/db.js";

export async function listar(req, res) {
  const [rows] = await db.query("SELECT * FROM planos");
  res.json(rows);
}

export async function criar(req, res) {
  const { nome, descricao, valor, duracao_meses } = req.body;

  await db.query(
    "INSERT INTO planos (nome, descricao, valor, duracao_meses) VALUES (?, ?, ?, ?)",
    [nome, descricao, valor, duracao_meses]
  );

  res.json({ message: "Plano criado" });
}
