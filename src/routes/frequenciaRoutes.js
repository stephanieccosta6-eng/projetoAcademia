const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.status(200).json([
        { id: 1, aluno_id: 1, data: "2026-05-06", status: "Presente" }
    ]);
});

module.exports = router;