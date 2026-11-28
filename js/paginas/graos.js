/* ==========================================================================
   PÁGINA GRÃOS — lista de cafés com filtro por categoria
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const areaFiltros = document.querySelector("#filtros");
  const lista = document.querySelector("#lista-produtos");
  const contador = document.querySelector("#contador");

  // A categoria inicial pode vir da URL (ex.: graos.html?categoria=capsulas)
  const parametros = new URLSearchParams(window.location.search);
  let categoriaAtual = parametros.get("categoria") || "todos";
  if (!CATEGORIAS.some((c) => c.id === categoriaAtual)) categoriaAtual = "todos";

  // Cria os botões de filtro a partir da lista de categorias
  areaFiltros.innerHTML = CATEGORIAS.map(
    (categoria) => `
      <button class="filtro" type="button" data-categoria="${categoria.id}"
              aria-pressed="${categoria.id === categoriaAtual}">
        ${categoria.nome}
      </button>`
  ).join("");

  function renderizar() {
    const filtrados =
      categoriaAtual === "todos"
        ? PRODUTOS
        : PRODUTOS.filter((produto) => produto.categoria === categoriaAtual);

    lista.innerHTML = filtrados.length
      ? filtrados.map(criarCardProduto).join("")
      : '<p class="lista-vazia">Nenhum café nesta categoria por enquanto.</p>';

    contador.textContent = `${filtrados.length} ${filtrados.length === 1 ? "produto" : "produtos"}`;

    // Atualiza o visual dos botões
    areaFiltros.querySelectorAll(".filtro").forEach((botao) => {
      const ativo = botao.dataset.categoria === categoriaAtual;
      botao.classList.toggle("filtro--ativo", ativo);
      botao.setAttribute("aria-pressed", String(ativo));
    });
  }

  areaFiltros.addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-categoria]");
    if (!botao) return;

    categoriaAtual = botao.dataset.categoria;
    renderizar();

    // Guarda o filtro na URL sem recarregar a página
    const url = new URL(window.location);
    if (categoriaAtual === "todos") url.searchParams.delete("categoria");
    else url.searchParams.set("categoria", categoriaAtual);
    history.replaceState(null, "", url);
  });

  ativarBotoesAdicionar(lista);
  renderizar();
});
