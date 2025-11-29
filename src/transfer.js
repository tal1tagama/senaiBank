const { users } = require("./database");
const { transfer } = require("./bankService");

function handleTransferRoute(req, res) {
  const { senderId, receiverId, amount } = req.body;

  const sender = users.find(u => u.id === senderId);
  const receiver = users.find(u => u.id === receiverId);

  if (!sender || !receiver) {
    return res.status(400).json({ error: "Usuário não encontrado" });
  }

  try {
    transfer(sender, receiver, amount);
    return res.status(200).json({
      message: "Transferência realizada com sucesso",
      sender,
      receiver
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

module.exports = { handleTransferRoute };
