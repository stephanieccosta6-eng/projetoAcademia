const express = require('express');
const router = express.Router();

let instrutores = [
    { id: 1, nome: "Professor Girafales", especialidade: "Musculação", telefone: "1199999999", email: "girafales@escola.com" }
];

router.get('/', (req, res) => {
    res.status(200).json(instrutores);
});

router.post('/', (req, res) => {
    const { nome, especialidade, telefone, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({ erro: "Nome e Email são obrigatórios!" });
    }

    const novo = { id: instrutores.length + 1, nome, especialidade, telefone, email };
    instrutores.push(novo);
    
    res.status(201).json(novo);
});

module.exports = router;