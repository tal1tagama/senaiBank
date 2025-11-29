const express = require("express");
const { handleTransferRoute, resetAccounts } = require("./transfer");

const { accounts } = require("./bankService");

const app = express();
app.use(express.json());

app.post("/transfer", handleTransferRoute);

app.get("/accounts", (req, res) => {
  res.status(200).json({
    message: "Contas carregadas com sucesso!",
    accounts,
  });
});

app.get("/status", (req, res) => {
  res.status(200).json({
    message: "API SENAI BANK funcionando 👌",
    instructions: {
      test_transfer: "Use POST /transfer com JSON (via Postman, Thunder Client ou Talend API Tester).",
      check_accounts: "Acesse /accounts para visualizar os saldos."
    }
  });
});

app.resetForTests = resetAccounts;

module.exports = { app };
