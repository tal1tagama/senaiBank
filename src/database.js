let users = [
  { id: 1, name: "Talita", balance: 1000 },
  { id: 2, name: "Maria", balance: 500 },
  { id: 3, name: "João", balance: 2000 }
];

function resetUsers() {
  users = [
    { id: 1, name: "Talita", balance: 1000 },
    { id: 2, name: "Maria", balance: 500 },
    { id: 3, name: "João", balance: 2000 }
  ];
}

module.exports = { users, resetUsers };
