const express = require('express');
const router = express.Router();

let alunos = [];

router.get('/', (req, res) => {
    res.status(200).json(alunos);
});

router.post('/', (req, res) => {
    const { nome, cpf, email, plano_id } = req.body;
    if (!nome || !cpf || !email) return res.status(400).json({ erro: "Dados incompletos" });

    const novo = { id: alunos.length + 1, nome, cpf, email, plano_id };
    alunos.push(novo);
    res.status(201).json(novo);
});

module.exports = router;