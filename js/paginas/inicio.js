/* ==========================================================================
   PÁGINA INICIAL — monta as vitrines de cafés e de máquinas
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const listaCafes = document.querySelector("#lista-cafes");
  const listaMaquinas = document.querySelector("#lista-maquinas");

  // Mostra só os 3 primeiros cafés na vitrine da home
  listaCafes.innerHTML = PRODUTOS.slice(0, 3).map(criarCardProduto).join("");
  ativarBotoesAdicionar(listaCafes);

  listaMaquinas.innerHTML = MAQUINAS.map((maquina) => criarCardMaquina(maquina)).join("");
});
