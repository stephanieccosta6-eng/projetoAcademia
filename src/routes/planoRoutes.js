const express = require('express');
const router = express.Router();

// Dados dos planos que o frontend espera receber
router.get('/', (req, res) => {
    const planos = [
        { id: 1, nome: "Plano Mensal", preco: 80.00 },
        { id: 2, nome: "Plano Trimestral", preco: 210.00 },
        { id: 3, nome: "Plano Anual", preco: 700.00 }
    ];
    
    console.log("Planos enviados para o frontend");
    res.status(200).json(planos);
});

module.exports = router;