// Dados dos projetos
const projectsData = [
  {
    image: "https://s03.video.glbimg.com/x720/8149182.jpg",
    alt: "Voluntários distribuindo alimentos",
    title: "Projeto Alimentar com Amor",
    description: "Este projeto distribui cestas básicas para famílias em situação de vulnerabilidade. Com a ajuda de voluntários, conseguimos alcançar centenas de famílias todos os meses."
  },
  {
    image: "https://tse1.mm.bing.net/th/id/OIP.9hWEnGmHCnSKqmUcv6P_awHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
    alt: "Crianças em aula de reforço escolar",
    title: "Educar para o Futuro",
    description: "Promovemos aulas de reforço escolar, leitura e informática básica para crianças e adolescentes, contribuindo para o desenvolvimento educacional e social."
  },
  {
    image: "https://tse2.mm.bing.net/th/id/OIP.QNG5u54aFjOUu-59V0Du3QHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    alt: "Atendimento médico voluntário em comunidade",
    title: "Saúde em Movimento",
    description: "Profissionais da saúde oferecem atendimento e orientação gratuita em comunidades carentes, promovendo qualidade de vida e bem-estar."
  }
];

export const templates = {
  home: () => `
    <section>
      <h2>Bem-vindo à ONG Divina Esperança</h2>
      <p>Transformamos vidas através da solidariedade, educação e cuidado. Há mais de 10 anos levando esperança para quem mais precisa.</p>
      <div class="hero-actions">
        <button onclick="navigateTo('cadastro')" class="btn">Seja Voluntário</button>
        <button onclick="navigateTo('projetos')" class="btn">Conheça Nossos Projetos</button>
      </div>
    </section>
  `,

  projetos: () => `
    <section>
      <h2>Nossos Projetos de Impacto Social</h2>
      
      ${projectsData.map(project => `
        <article class="projeto">
          <img src="${project.image}" alt="${project.alt}">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </article>
      `).join('')}
      
      <section class="voluntario-section">
        <h3>Seja um Voluntário</h3>
        <p>Você pode fazer parte dessa transformação! Cadastre-se para ser voluntário e participe de ações sociais que fazem a diferença.</p>
        <button onclick="navigateTo('cadastro')" class="btn">Cadastre-se como voluntário</button>
      </section>
      
      <section class="doacoes-section">
        <h3>Como Doar</h3>
        <p>Sua contribuição ajuda a manter nossos projetos ativos. Faça sua doação de forma simples e segura:</p>
        <ul>
          <li><strong>Pix:</strong> doacoes@ongdivinaesperanca.org</li>
          <li><strong>Conta bancária:</strong> Banco Solidário – Ag. 1234 – C/C 56789-0</li>
        </ul>
        <img src="https://th.bing.com/th/id/R.6f4203da20f907007be81f11a5c052ad?rik=u0%2buI%2fzVFBnZmw&pid=ImgRaw&r=0" alt="Pessoa fazendo uma doação online">
      </section>
    </section>
  `,

  cadastro: () => `
    <section>
      <h2>Formulário de Cadastro</h2>
      <p>Preencha suas informações corretamente para participar como voluntário em nossos projetos sociais.</p>
      
      <form id="formCadastro">
        <fieldset>
          <legend>Informações Pessoais</legend>
          
          <label for="nome">Nome Completo:</label>
          <input type="text" id="nome" name="nome" required placeholder="Seu nome completo">
          <span class="error-message" id="nome-error"></span>

          <label for="email">E-mail:</label>
          <input type="email" id="email" name="email" required placeholder="exemplo@email.com">
          <span class="error-message" id="email-error"></span>

          <label for="cpf">CPF:</label>
          <input type="text" id="cpf" name="cpf" required placeholder="000.000.000-00" maxlength="14">
          <span class="error-message" id="cpf-error"></span>

          <label for="telefone">Telefone:</label>
          <input type="tel" id="telefone" name="telefone" required placeholder="(00) 00000-0000" maxlength="15">
          <span class="error-message" id="telefone-error"></span>

          <label for="data-nascimento">Data de Nascimento:</label>
          <input type="date" id="data-nascimento" name="data-nascimento" required>
          <span class="error-message" id="data-nascimento-error"></span>
        </fieldset>

        <fieldset>
          <legend>Endereço</legend>

          <label for="endereco">Endereço:</label>
          <input type="text" id="endereco" name="endereco" required placeholder="Rua, número e complemento">
          <span class="error-message" id="endereco-error"></span>

          <label for="cep">CEP:</label>
          <input type="text" id="cep" name="cep" required placeholder="00000-000" maxlength="9">
          <span class="error-message" id="cep-error"></span>

          <label for="cidade">Cidade:</label>
          <input type="text" id="cidade" name="cidade" required>
          <span class="error-message" id="cidade-error"></span>

          <label for="estado">Estado:</label>
          <select id="estado" name="estado" required>
            <option value="">Selecione...</option>
            <option value="SP">SP</option>
            <option value="RJ">RJ</option>
            <option value="MG">MG</option>
            <option value="RS">RS</option>
            <option value="PR">PR</option>
            <option value="BA">BA</option>
          </select>
          <span class="error-message" id="estado-error"></span>
        </fieldset>

        <button type="submit">Enviar Cadastro</button>
      </form>
      
      <div id="feedback"></div>
      
      <div id="lista-usuarios">
        <h3>Voluntários Cadastrados</h3>
        <div id="usersList"></div>
      </div>
    </section>
  `
};
