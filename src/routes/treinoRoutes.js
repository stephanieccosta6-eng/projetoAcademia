const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).json([
        { id: 1, aluno_id: 1, descricao: "Treino A - Peito e Tríceps" },
        { id: 2, aluno_id: 1, descricao: "Treino B - Costas e Bíceps" }
    ]);
});

module.exports = router;