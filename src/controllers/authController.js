
import bcrypt from "bcryptjs";
import { db } from "../config/db.js";
import { signToken } from "../utils/jwt.js";

export async function registrar(req, res) {
  const { nome, email, senha } = req.body;

  const hash = await bcrypt.hash(senha, 10);

  await db.query(
    "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
    [nome, email, hash]
  );

  res.json({ message: "Usuário criado" });
}

export async function login(req, res) {
  const { email, senha } = req.body;

  const [rows] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);

  if (!rows.length) return res.status(401).json({ error: "Usuário não encontrado" });

  const user = rows[0];

  const ok = await bcrypt.compare(senha, user.senha);

  if (!ok) return res.status(401).json({ error: "Senha inválida" });

  const token = signToken({ id: user.id, email: user.email });

  res.json({ token });
}
