// Sistema simples de armazenamento local

// Função para salvar usuário
export function saveUser(user) {
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuarios.push(user);
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// Função para obter usuários
export function getUsers() {
  return JSON.parse(localStorage.getItem("usuarios")) || [];
}
