const request = require('supertest');
const app = require('../src/app');

describe('Testes Básicos de Conectividade', () => {
    it('Deve responder status 200 na rota raiz', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
        // Agora o texto bate exatamente com o app.js
        expect(res.body.mensagem).toBe("API Academia Online");
    });
});