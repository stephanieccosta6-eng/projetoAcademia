const express = require('express');
const cors = require('cors');

// Importações
const authRoutes = require('./routes/authRoutes');
const alunoRoutes = require('./routes/alunoRoutes');
const planoRoutes = require('./routes/planoRoutes');
const instrutorRoutes = require('./routes/instrutorRoutes');
const treinoRoutes = require('./routes/treinoRoutes');
const frequenciaRoutes = require('./routes/frequenciaRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Desbloqueio total para ngrok e Vercel
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, PUT, POST, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type, ngrok-skip-browser-warning");
    next();
});

app.get('/', (req, res) => res.status(200).json({ mensagem: "API Academia Online Ativa" }));

// Rotas (Atenção aos nomes no plural!)
app.use('/auth', authRoutes);
app.use('/alunos', alunoRoutes);
app.use('/planos', planoRoutes);
app.use('/instrutores', instrutorRoutes); // Rota corrigida aqui
app.use('/treinos', treinoRoutes);
app.use('/frequencia', frequenciaRoutes);

module.exports = app;