// Máscaras simples para campos

// Máscara para CPF
function mascaraCPF(input) {
  let valor = input.value.replace(/\D/g, '');
  valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
  valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
  valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  input.value = valor;
}

// Máscara para telefone
function mascaraTelefone(input) {
  let valor = input.value.replace(/\D/g, '');
  valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
  valor = valor.replace(/(\d)(\d{4})$/, '$1-$2');
  input.value = valor;
}

// Máscara para CEP
function mascaraCEP(input) {
  let valor = input.value.replace(/\D/g, '');
  valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
  input.value = valor;
}

// Função para inicializar as máscaras
export function initMasks() {
  // CPF
  const cpfInput = document.getElementById('cpf');
  if (cpfInput) {
    cpfInput.addEventListener('input', () => mascaraCPF(cpfInput));
  }
  
  // Telefone
  const telefoneInput = document.getElementById('telefone');
  if (telefoneInput) {
    telefoneInput.addEventListener('input', () => mascaraTelefone(telefoneInput));
  }
  
  // CEP
  const cepInput = document.getElementById('cep');
  if (cepInput) {
    cepInput.addEventListener('input', () => mascaraCEP(cepInput));
  }
}