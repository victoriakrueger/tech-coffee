/* ==========================================================================
   CARDS — funções que transformam um objeto de dados em HTML
   Usadas pelas páginas Início, Grãos, Máquinas e Detalhes.
   ========================================================================== */

/* Card de café (produto) */
function criarCardProduto(produto) {
  return `
    <article class="card-produto">
      <img class="card-produto__imagem" src="${produto.imagem}" alt="${produto.alt}" loading="lazy" width="640" height="420">
      <div class="card-produto__corpo">
        <h3>${produto.nome}</h3>
        <p class="card-produto__descricao">${produto.descricaoCurta}</p>
        <div class="card-produto__rodape">
          <span class="card-produto__preco">A partir de ${formatarPreco(produto.preco)}</span>
          <button class="card-produto__botao" type="button" data-adicionar="${produto.id}"
                  aria-label="Adicionar ${produto.nome} à lista">+</button>
        </div>
      </div>
    </article>
  `;
}

/* Card de máquina — o card inteiro é um link para a página de detalhes */
function criarCardMaquina(maquina, mostrarPreco = false) {
  const preco = mostrarPreco
    ? `<span class="card-maquina__preco">A partir de ${formatarPreco(maquina.preco)} <small>/mês</small></span>`
    : "";

  return `
    <a class="card-maquina" href="maquina.html?id=${maquina.id}">
      <div class="card-maquina__imagem-fundo">
        <img class="card-maquina__imagem" src="${maquina.imagem}" alt="${maquina.alt}" loading="lazy" width="846" height="600">
      </div>
      <h3 class="card-maquina__nome">${maquina.nomeCurto}</h3>
      <p class="card-maquina__descricao">${maquina.resumo}</p>
      ${preco}
    </a>
  `;
}

/* Botão "+" dos cards de produto: mostra uma confirmação */
function ativarBotoesAdicionar(container) {
  container.addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-adicionar]");
    if (!botao) return;

    const produto = PRODUTOS.find((p) => p.id === botao.dataset.adicionar);
    mostrarToast(`${produto.nome} adicionado à sua lista ☕`);
  });
}
