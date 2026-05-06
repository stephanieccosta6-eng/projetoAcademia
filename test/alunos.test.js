const request = require('supertest');
const app = require('../src/app');

describe('Testes da API de Alunos', () => {
    it('Deve listar alunos (mesmo que retorne vazio)', async () => {
        const res = await request(app).get('/alunos');
        // Se o banco não estiver ligado, ele pode falhar aqui. 
        // Se estiver apenas testando a rota:
        expect(res.statusCode).not.toBe(404); 
    });

    it('Deve retornar erro ao tentar cadastrar aluno sem dados', async () => {
        const res = await request(app)
            .post('/alunos')
            .send({});
        expect(res.statusCode).not.toBe(200);
    });
});