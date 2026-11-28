# ☕ Tech Coffee — Café & Máquinas

Site do **Projeto Website (N3)** da disciplina **Ferramentas Web e UX** (Prof. Claudinei Dias).
Ele foi programado a partir do protótipo de alta fidelidade feito no Figma na N1.

A Tech Coffee aluga máquinas de café e vende cafés selecionados para casas e escritórios.

🔗 **Site publicado:** `https://SEU-USUARIO.github.io/tech-coffee/` *(atualizar depois de publicar)*

---

## 🛠️ Tecnologias

- **HTML5**: estrutura semântica (`header`, `nav`, `main`, `section`, `article`, `dialog`)
- **CSS3**: variáveis, Flexbox, Grid, media queries e animações (sem frameworks)
- **JavaScript puro**: Web Components (`customElements`), manipulação do DOM, eventos, validação de formulários, `URLSearchParams`, `localStorage`
- **Google Fonts**: Playfair Display (títulos) e Inter (textos)
- **Git, GitHub e GitHub Pages**

Nenhum framework ou biblioteca externa foi usado.

---

## 📁 Estrutura de pastas

```
tech-coffee/
├── index.html            → Página inicial
├── graos.html            → Produtos (cafés) com filtro por categoria
├── maquinas.html         → Lista de máquinas para alugar
├── maquina.html          → Detalhes da máquina (?id=...)
├── login.html            → Login / criar conta
├── sobre.html            → Sobre nós + contato
│
├── css/
│   ├── base.css          → Variáveis (cores, fontes), reset, tipografia, utilitários
│   ├── componentes.css   → Header, menu mobile, footer, botões, cards, formulários, toast, modal
│   └── paginas.css       → Estilos específicos de cada página
│
├── js/
│   ├── dados.js          → Dados dos produtos, máquinas e planos
│   ├── utils.js          → Ícones SVG, formatar preço, toast, validação
│   ├── componentes/
│   │   ├── tc-header.js  → Web Component <tc-header> (menu desktop + menu mobile)
│   │   ├── tc-footer.js  → Web Component <tc-footer>
│   │   └── cards.js      → Funções que criam os cards de produto e de máquina
│   └── paginas/
│       ├── inicio.js     → Monta as vitrines da home
│       ├── graos.js      → Filtro por categoria
│       ├── maquinas.js   → Lista de máquinas
│       ├── maquina.js    → Detalhes, ficha técnica e modal de aluguel
│       ├── login.js      → Validação, mostrar senha, lembrar e-mail, criar conta
│       └── sobre.js      → Formulário de contato
│
└── assets/img/           → Fotos do protótipo (hero, cafés, máquinas) e favicon
```

---

## 📄 Páginas e funcionalidades

| Página | O que tem |
|---|---|
| **Início** | Hero "Tech Coffee", vitrine "Descubra seu café", vitrine "Máquinas para alugar" e benefícios |
| **Grãos / Produtos** | Todos os cafés e filtros (Todos, Grãos, Moído, Cápsulas, Bebidas). O filtro fica salvo na URL |
| **Máquinas** | Cards com preço mensal que levam à página de detalhes |
| **Detalhes da máquina** | Uma página só serve para todas as máquinas (`maquina.html?id=compacta-essenza`). Tem trilha de navegação, especificações, botão **Ver especificações** (abre a ficha técnica), botão **Alugar agora** (abre um modal com planos mensal, semestral e anual) e "Outras máquinas" |
| **Login** | Validação de e-mail e senha, botão de mostrar senha, "Lembrar de mim" (salva o e-mail no `localStorage`), "Esqueci minha senha" e troca para **Criar conta** |
| **Sobre nós** | História, como funciona o aluguel e formulário de contato com validação |

---

## 📱 Responsividade

O layout se adapta a três faixas de tela:

- **Desktop** (acima de 960px): grade de 3 colunas e menu horizontal
- **Tablet** (até 960px): grade de 2 colunas
- **Mobile** (até 768px / 600px): header marrom com **menu hambúrguer**, hero ocupando a tela inteira, cards em 1 coluna, nomes das máquinas centralizados e a tela de login sem o painel lateral, como no protótipo mobile do Figma

---

## ♿ Boas práticas de UI/UX e acessibilidade

- Paleta e tipografia centralizadas em variáveis CSS (`:root` em `base.css`)
- Hierarquia visual com sobretítulo, título e texto de apoio
- Estados de *hover*, foco visível (`:focus-visible`) e item ativo no menu
- Link "Pular para o conteúdo", `aria-label`, `aria-expanded`, `aria-current` e textos alternativos nas imagens
- Mensagens de erro ao lado de cada campo do formulário
- Respeita a configuração `prefers-reduced-motion`

---

## ▶️ Como rodar localmente

Não precisa instalar nada. Basta abrir o `index.html` no navegador.
Se preferir, use a extensão **Live Server** do VS Code.

---

## 🚀 Como publicar no GitHub Pages

1. Crie um repositório **público** no GitHub (ex.: `tech-coffee`).
2. Envie todos os arquivos desta pasta para a branch `main`. O `index.html` deve ficar na raiz.
3. No repositório, vá em **Settings → Pages**.
4. Em **Source**, escolha **Deploy from a branch**. Depois selecione **main** e a pasta **/(root)** e clique em **Save**.
5. Aguarde 1 ou 2 minutos. O link aparece no topo da página: `https://SEU-USUARIO.github.io/tech-coffee/`
6. Atualize o link no início deste README.

---

## 🖼️ Imagens

As fotos em `assets/img/` são as mesmas do protótipo no Figma. Elas foram tratadas para aumentar a resolução (redução de ruído, ampliação e nitidez).
Para trocar uma imagem, basta alterar o caminho em `js/dados.js`. A imagem do topo da home fica no `index.html`.

---

## 👥 Equipe

| Integrante | Responsabilidade |
|---|---|
| Nome | Página / componente |
| Nome | Página / componente |
| Nome | Página / componente |
| Nome | Página / componente |
