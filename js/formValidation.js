import { saveUser, getUsers } from "./storage.js";

// Validação simples do CPF
function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]/g, '');
  return cpf.length === 11 && !/^(\d)\1{10}$/.test(cpf);
}

// Validação de email
function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Mostrar erro
function mostrarErro(campo, mensagem) {
  const errorElement = document.getElementById(`${campo}-error`);
  if (errorElement) {
    errorElement.textContent = mensagem;
    errorElement.style.display = 'block';
  }
}

// Limpar erro
function limparErro(campo) {
  const errorElement = document.getElementById(`${campo}-error`);
  if (errorElement) {
    errorElement.textContent = '';
    errorElement.style.display = 'none';
  }
}

// Mostrar feedback
function mostrarFeedback(mensagem, tipo = 'info') {
  const feedback = document.getElementById('feedback');
  if (feedback) {
    const classe = tipo === 'erro' ? 'error' : 'success';
    feedback.innerHTML = `<div class="alert ${classe}">${mensagem}</div>`;
  }
}

// Exibir usuários cadastrados
function exibirUsuarios() {
  const lista = document.getElementById('usersList');
  if (!lista) return;
  
  const usuarios = getUsers();
  
  if (usuarios.length === 0) {
    lista.innerHTML = '<p>Nenhum voluntário cadastrado ainda.</p>';
    return;
  }
  
  const html = usuarios.map(user => `
    <div class="user-card">
      <h4>${user.nome}</h4>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>CPF:</strong> ${user.cpf}</p>
      <p><strong>Cidade:</strong> ${user.cidade} - ${user.estado}</p>
    </div>
  `).join('');
  
  lista.innerHTML = html;
}

// Função principal de inicialização
export function initFormValidation() {
  const form = document.getElementById('formCadastro');
  if (!form) return;
  
  // Validação no envio do formulário
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Pegar dados do formulário
    const dados = {
      nome: document.getElementById('nome').value.trim(),
      email: document.getElementById('email').value.trim(),
      cpf: document.getElementById('cpf').value.trim(),
      telefone: document.getElementById('telefone').value.trim(),
      'data-nascimento': document.getElementById('data-nascimento').value,
      endereco: document.getElementById('endereco').value.trim(),
      cep: document.getElementById('cep').value.trim(),
      cidade: document.getElementById('cidade').value.trim(),
      estado: document.getElementById('estado').value
    };
    
    let temErro = false;
    
    // Limpar erros anteriores
    Object.keys(dados).forEach(campo => limparErro(campo));
    
    // Validar campos obrigatórios
    if (!dados.nome || dados.nome.length < 3) {
      mostrarErro('nome', 'Nome deve ter pelo menos 3 caracteres');
      temErro = true;
    }
    
    if (!validarEmail(dados.email)) {
      mostrarErro('email', 'Digite um email válido');
      temErro = true;
    }
    
    if (!validarCPF(dados.cpf)) {
      mostrarErro('cpf', 'CPF inválido');
      temErro = true;
    }
    
    if (!dados.telefone) {
      mostrarErro('telefone', 'Telefone é obrigatório');
      temErro = true;
    }
    
    if (!dados['data-nascimento']) {
      mostrarErro('data-nascimento', 'Data de nascimento é obrigatória');
      temErro = true;
    }
    
    if (!dados.endereco) {
      mostrarErro('endereco', 'Endereço é obrigatório');
      temErro = true;
    }
    
    if (!dados.cep) {
      mostrarErro('cep', 'CEP é obrigatório');
      temErro = true;
    }
    
    if (!dados.cidade) {
      mostrarErro('cidade', 'Cidade é obrigatória');
      temErro = true;
    }
    
    if (!dados.estado) {
      mostrarErro('estado', 'Estado é obrigatório');
      temErro = true;
    }
    
    // Verificar se email já existe
    const usuarios = getUsers();
    if (usuarios.some(u => u.email === dados.email)) {
      mostrarErro('email', 'Este email já está cadastrado');
      temErro = true;
    }
    
    if (temErro) {
      mostrarFeedback('Por favor, corrija os erros no formulário.', 'erro');
      return;
    }
    
    // Salvar usuário
    try {
      saveUser(dados);
      mostrarFeedback('Cadastro realizado com sucesso!', 'sucesso');
      form.reset();
      exibirUsuarios();
    } catch (error) {
      mostrarFeedback('Erro ao salvar cadastro. Tente novamente.', 'erro');
    }
  });
  
  // Carregar usuários ao inicializar
  exibirUsuarios();
}
