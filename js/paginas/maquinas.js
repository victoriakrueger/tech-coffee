/* ==========================================================================
   PÁGINA MÁQUINAS — lista todas as máquinas para alugar
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const lista = document.querySelector("#lista-maquinas");
  lista.innerHTML = MAQUINAS.map((maquina) => criarCardMaquina(maquina, true)).join("");
});
