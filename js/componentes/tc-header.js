/* ==========================================================================
   COMPONENTE <tc-header>
   Cabeçalho reutilizado em todas as páginas (Web Component, sem framework).

   Uso no HTML:  <tc-header ativo="inicio"></tc-header>
   Valores de "ativo": inicio | produtos | maquinas | sobre | conta
   ========================================================================== */

class TcHeader extends HTMLElement {
  connectedCallback() {
    const ativo = this.getAttribute("ativo") || "";

    // Links do menu desktop
    const linksDesktop = [
      { id: "inicio", texto: "Início", href: "index.html" },
      { id: "produtos", texto: "Produtos", href: "graos.html" },
      { id: "maquinas", texto: "Máquinas", href: "maquinas.html" },
      { id: "sobre", texto: "Sobre nós", href: "sobre.html" },
    ];

    // Links do menu mobile (mesma ordem do protótipo)
    const linksMobile = [
      { id: "maquinas", texto: "Máquinas", href: "maquinas.html", icone: ICONES.maquina },
      { id: "produtos", texto: "Grãos", href: "graos.html", icone: ICONES.grao },
      { id: "contato", texto: "Contato", href: "sobre.html#contato", icone: ICONES.contato },
      { id: "conta", texto: "Minha conta", href: "login.html", icone: ICONES.usuario },
    ];

    const classeAtivo = (id, base) => (id === ativo ? `${base} ${base}--ativo` : base);
    const ariaAtual = (id) => (id === ativo ? ' aria-current="page"' : "");

    this.innerHTML = `
      <a class="pular-conteudo" href="#conteudo">Pular para o conteúdo</a>
      <header class="header">
        <div class="container header__conteudo">
          <a class="logo" href="index.html" aria-label="Tech Coffee — página inicial">
            <span class="logo__nome">TECH COFFEE</span>
            <span class="logo__slogan">CAFÉ &amp; MÁQUINAS</span>
          </a>

          <nav class="nav" aria-label="Menu principal">
            <ul class="nav__lista">
              ${linksDesktop
                .map(
                  (link) =>
                    `<li><a class="${classeAtivo(link.id, "nav__link")}" href="${link.href}"${ariaAtual(link.id)}>${link.texto}</a></li>`
                )
                .join("")}
            </ul>
            <a class="botao-conta" href="login.html" aria-label="Minha conta">${ICONES.usuario}</a>
          </nav>

          <button class="botao-menu" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-mobile">
            ${ICONES.menu}
          </button>
        </div>
      </header>

      <nav class="menu-mobile" id="menu-mobile" aria-label="Menu mobile">
        <ul class="menu-mobile__lista">
          ${linksMobile
            .map(
              (link) =>
                `<li><a class="${classeAtivo(link.id, "menu-mobile__link")}" href="${link.href}"${ariaAtual(link.id)}>${link.icone}${link.texto}</a></li>`
            )
            .join("")}
        </ul>
      </nav>
    `;

    this.configurarMenuMobile();
  }

  configurarMenuMobile() {
    const botao = this.querySelector(".botao-menu");
    const menu = this.querySelector(".menu-mobile");

    const abrirOuFechar = (abrir) => {
      menu.classList.toggle("menu-mobile--aberto", abrir);
      document.body.classList.toggle("sem-rolagem", abrir);
      botao.setAttribute("aria-expanded", String(abrir));
      botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
      botao.innerHTML = abrir ? ICONES.fechar : ICONES.menu;
    };

    botao.addEventListener("click", () => {
      const estaAberto = menu.classList.contains("menu-mobile--aberto");
      abrirOuFechar(!estaAberto);
    });

    // Fecha ao clicar em um link (útil para o link "Contato", que é uma âncora)
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => abrirOuFechar(false));
    });

    // Fecha com a tecla Esc
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && menu.classList.contains("menu-mobile--aberto")) {
        abrirOuFechar(false);
        botao.focus();
      }
    });

    // Se a tela aumentar para desktop com o menu aberto, fecha o menu
    window.matchMedia("(min-width: 769px)").addEventListener("change", (mq) => {
      if (mq.matches) abrirOuFechar(false);
    });
  }
}

customElements.define("tc-header", TcHeader);
