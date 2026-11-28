/* ==========================================================================
   COMPONENTE <tc-footer>
   Rodapé reutilizado em todas as páginas.
   Uso no HTML:  <tc-footer></tc-footer>
   ========================================================================== */

class TcFooter extends HTMLElement {
  connectedCallback() {
    const ano = new Date().getFullYear();

    this.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer__grade">
            <div>
              <a class="logo logo--claro" href="index.html" aria-label="Tech Coffee — página inicial">
                <span class="logo__nome">TECH COFFEE</span>
                <span class="logo__slogan">CAFÉ &amp; MÁQUINAS</span>
              </a>
              <p class="footer__descricao">
                Aluguel de máquinas de café e cafés selecionados para sua casa ou escritório.
              </p>
            </div>

            <div>
              <h2 class="footer__titulo">Navegação</h2>
              <ul class="footer__lista">
                <li><a href="index.html">Início</a></li>
                <li><a href="graos.html">Produtos</a></li>
                <li><a href="maquinas.html">Máquinas</a></li>
                <li><a href="sobre.html">Sobre nós</a></li>
                <li><a href="login.html">Minha conta</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer__titulo">Contato</h2>
              <ul class="footer__lista">
                <li><a href="mailto:contato@techcoffee.com.br">contato@techcoffee.com.br</a></li>
                <li><a href="tel:+554730000000">(47) 3000-0000</a></li>
                <li><p>Joinville — SC</p></li>
              </ul>
            </div>
          </div>

          <p class="footer__rodape">
            © ${ano} Tech Coffee · Projeto acadêmico — Ferramentas Web e UX
          </p>
        </div>
      </footer>
    `;
  }
}

customElements.define("tc-footer", TcFooter);
