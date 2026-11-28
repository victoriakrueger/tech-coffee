/* ==========================================================================
   PÁGINA DETALHES DA MÁQUINA
   Uma única página HTML serve para todas as máquinas:
   o id vem da URL (maquina.html?id=espresso-pro-touch).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const area = document.querySelector("#detalhe");
  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get("id") || MAQUINAS[0].id;
  const maquina = MAQUINAS.find((m) => m.id === id);

  if (!maquina) {
    area.innerHTML = `
      <div class="nao-encontrado">
        <h1>Máquina não encontrada</h1>
        <p>O link pode estar incorreto ou a máquina saiu do catálogo.</p>
        <a class="botao botao--primario" href="maquinas.html">Ver todas as máquinas</a>
      </div>`;
    return;
  }

  document.title = `${maquina.nome} | Tech Coffee`;
  const esp = maquina.especificacoes;

  area.innerHTML = `
    <nav class="trilha" aria-label="Você está em">
      <a href="index.html">Início</a> /
      <a href="maquinas.html">Máquinas</a> /
      <span aria-current="page">${maquina.nomeCurto}</span>
    </nav>

    <div class="detalhe__grade">
      <div class="detalhe__imagem-fundo">
        <img class="detalhe__imagem" src="${maquina.imagem}" alt="${maquina.alt}" width="846" height="600">
      </div>

      <div class="detalhe__info">
        <span class="sobretitulo">Aluguel de máquinas</span>
        <h1 class="detalhe__titulo">${maquina.nome}</h1>
        <p class="detalhe__descricao">${maquina.descricao}</p>

        <p class="detalhe__preco">A partir de ${formatarPreco(maquina.preco)} <small>/ mês</small></p>

        <dl class="especificacoes">
          <div><dt>Capacidade</dt><dd>${esp.capacidade}</dd></div>
          <div><dt>Tipo de café</dt><dd>${esp.tipoCafe}</dd></div>
          <div><dt>Dimensões</dt><dd>${esp.dimensoes}</dd></div>
          <div><dt>Ideal para</dt><dd>${esp.idealPara}</dd></div>
        </dl>

        <div class="detalhe__acoes">
          <button class="botao botao--primario" type="button" id="botao-alugar">Alugar agora</button>
          <button class="botao botao--secundario" type="button" id="botao-ficha"
                  aria-expanded="false" aria-controls="ficha">Ver especificações</button>
        </div>
      </div>
    </div>

    <section class="ficha" id="ficha" hidden>
      <h2>Ficha técnica</h2>
      <ul class="ficha__lista">
        ${maquina.ficha.map(([nome, valor]) => `<li><span>${nome}</span><span>${valor}</span></li>`).join("")}
      </ul>
    </section>
  `;

  configurarFicha();
  configurarAluguel(maquina);
  mostrarOutrasMaquinas(maquina);
});

/* Botão "Ver especificações": mostra/esconde a ficha técnica */
function configurarFicha() {
  const botao = document.querySelector("#botao-ficha");
  const ficha = document.querySelector("#ficha");

  botao.addEventListener("click", () => {
    const abrir = ficha.hidden;
    ficha.hidden = !abrir;
    botao.setAttribute("aria-expanded", String(abrir));
    botao.textContent = abrir ? "Ocultar especificações" : "Ver especificações";
    if (abrir) ficha.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* Botão "Alugar agora": abre o modal para escolher o plano */
function configurarAluguel(maquina) {
  const modal = document.querySelector("#modal-aluguel");
  const listaPlanos = document.querySelector("#lista-planos");
  const formulario = modal.querySelector("form");

  modal.querySelector(".modal__texto").textContent = `Escolha o plano para a ${maquina.nome}.`;

  listaPlanos.innerHTML = PLANOS.map(
    (plano, indice) => `
      <label class="plano">
        <input type="radio" name="plano" value="${plano.id}" ${indice === 0 ? "checked" : ""}>
        <span class="plano__info">${plano.nome}<small>${plano.detalhe}</small></span>
        <span class="plano__preco">${formatarPreco(maquina.preco * (1 - plano.desconto))}/mês</span>
      </label>`
  ).join("");

  document.querySelector("#botao-alugar").addEventListener("click", () => modal.showModal());
  modal.querySelector("[data-fechar]").addEventListener("click", () => modal.close());

  // Fecha ao clicar fora da caixa do modal
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) modal.close();
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const planoEscolhido = PLANOS.find((p) => p.id === formulario.plano.value);
    modal.close();
    mostrarToast(`Pedido recebido! ${maquina.nomeCurto} no plano ${planoEscolhido.nome.toLowerCase()}. Entraremos em contato.`);
  });
}

/* Seção "Outras máquinas" no fim da página */
function mostrarOutrasMaquinas(maquinaAtual) {
  const lista = document.querySelector("#outras-maquinas");
  lista.innerHTML = MAQUINAS.filter((m) => m.id !== maquinaAtual.id)
    .map((maquina) => criarCardMaquina(maquina, true))
    .join("");
}
