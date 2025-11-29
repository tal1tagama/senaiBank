const { transfer } = require("../src/bankService");

describe("Testes Unitários — transfer()", () => {
  let accounts;

  beforeEach(() => {
    accounts = [
      { id: 1, balance: 1000 },
      { id: 2, balance: 500 }
    ];
  });

  test("Caminho feliz — transfere corretamente", () => {
    const result = transfer(accounts, 1, 2, 100);
    expect(result.find(a => a.id === 1).balance).toBe(900);
    expect(result.find(a => a.id === 2).balance).toBe(600);
  });

  test("Saldo insuficiente — erro", () => {
    expect(() => transfer(accounts, 1, 2, 99999)).toThrow(/saldo insuficiente/i);
  });

  test("Valor zero — erro", () => {
    expect(() => transfer(accounts, 1, 2, 0)).toThrow();
  });

  test("Valor negativo — erro", () => {
    expect(() => transfer(accounts, 1, 2, -50)).toThrow();
  });

  test("ID origem não existe", () => {
    expect(() => transfer(accounts, 999, 2, 100)).toThrow();
  });

  test("ID destino não existe", () => {
    expect(() => transfer(accounts, 1, 999, 100)).toThrow();
  });

  test("Atomicidade — falha no crédito reverte tudo", () => {
    accounts[1].failOnCredit = true;

    expect(() => transfer(accounts, 1, 2, 100)).toThrow();

    expect(accounts.find(a => a.id === 1).balance).toBe(1000);
    expect(accounts.find(a => a.id === 2).balance).toBe(500);
  });
});
