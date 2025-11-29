function transfer(sender, receiver, amount) {
  if (amount <= 0) {
    throw new Error("Valor inválido");
  }

  if (sender.balance < amount) {
    throw new Error("Saldo insuficiente");
  }

  sender.balance -= amount;
  receiver.balance += amount;

  return { sender, receiver };
}

module.exports = { transfer };
