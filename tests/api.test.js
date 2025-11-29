const request = require("supertest");
const { app } = require("../src/app");

describe("Testes de Integração — POST /transfer", () => {
  beforeEach(() => {
    app.resetForTests();
  });

  test("200 — Transferência válida", async () => {
    const res = await request(app).post("/transfer").send({
      fromId: 1,
      toId: 2,
      amount: 100
    });

    expect(res.status).toBe(200);
    expect(res.body.accounts.find(a => a.id === 1).balance).toBe(900);
  });

  test("400 — Campo amount faltando", async () => {
    const res = await request(app).post("/transfer").send({
      fromId: 1,
      toId: 2
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/amount/i);
  });

  test("Erro — usuário não existe", async () => {
    const res = await request(app).post("/transfer").send({
      fromId: 999,
      toId: 2,
      amount: 50
    });

    expect([400, 404]).toContain(res.status);
    expect(res.body.error).toMatch(/não encontrado|not found|origem/i);
  });
});
