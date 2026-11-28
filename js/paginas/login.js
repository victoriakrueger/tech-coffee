/* ==========================================================================
   PÁGINA LOGIN — validação do formulário, mostrar senha,
   "lembrar de mim" e troca entre "Entrar" e "Criar conta".
   Obs.: é um site estático, então não há servidor de verdade;
   o login é simulado apenas no navegador.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector("#form-login");
  const campoNome = document.querySelector("#nome");
  const grupoNome = document.querySelector("#grupo-nome");
  const campoEmail = document.querySelector("#email");
  const campoSenha = document.querySelector("#senha");
  const lembrar = document.querySelector("#lembrar");
  const botaoOlho = document.querySelector(".botao-olho");
  const botaoTrocar = document.querySelector("#botao-trocar");
  const textoTrocar = document.querySelector("#texto-trocar");
  const titulo = document.querySelector("#titulo-login");
  const subtitulo = document.querySelector("#subtitulo-login");
  const botaoEnviar = formulario.querySelector("button[type='submit']");
  const opcoes = document.querySelector(".login__opcoes");
  const mensagem = document.querySelector("#mensagem-login");

  let modoCadastro = false;

  /* Preenche o e-mail se o usuário marcou "Lembrar de mim" antes */
  try {
    const emailSalvo = localStorage.getItem("techcoffee-email");
    if (emailSalvo) {
      campoEmail.value = emailSalvo;
      lembrar.checked = true;
    }
  } catch (erro) {
    /* localStorage indisponível (ex.: modo privado) — segue sem lembrar */
  }

  /* Mostrar / esconder senha */
  botaoOlho.innerHTML = ICONES.olho;
  botaoOlho.addEventListener("click", () => {
    const mostrar = campoSenha.type === "password";
    campoSenha.type = mostrar ? "text" : "password";
    botaoOlho.innerHTML = mostrar ? ICONES.olhoFechado : ICONES.olho;
    botaoOlho.setAttribute("aria-label", mostrar ? "Esconder senha" : "Mostrar senha");
  });

  /* Alterna entre entrar e criar conta */
  botaoTrocar.addEventListener("click", () => {
    modoCadastro = !modoCadastro;
    grupoNome.hidden = !modoCadastro;
    opcoes.hidden = modoCadastro;
    titulo.textContent = modoCadastro ? "Criar sua conta" : "Entrar na sua conta";
    subtitulo.textContent = modoCadastro
      ? "Leva menos de um minuto para começar."
      : "Use seus dados para continuar a sua experiência Tech Coffee.";
    botaoEnviar.textContent = modoCadastro ? "Criar conta" : "Entrar";
    textoTrocar.textContent = modoCadastro ? "Já tem uma conta?" : "Ainda não tem uma conta?";
    botaoTrocar.textContent = modoCadastro ? "Entrar" : "Crie agora";
    campoSenha.autocomplete = modoCadastro ? "new-password" : "current-password";
    mensagem.hidden = true;
    [campoNome, campoEmail, campoSenha].forEach((campo) => definirErro(campo, ""));
  });

  /* Link "Esqueci minha senha" */
  document.querySelector("#esqueci-senha").addEventListener("click", (evento) => {
    evento.preventDefault();
    if (!emailValido(campoEmail.value.trim())) {
      definirErro(campoEmail, "Digite seu e-mail para recuperar a senha.");
      campoEmail.focus();
      return;
    }
    mostrarToast(`Enviamos um link de recuperação para ${campoEmail.value.trim()}`);
  });

  /* Valida enquanto o usuário corrige o campo */
  [campoNome, campoEmail, campoSenha].forEach((campo) => {
    campo.addEventListener("input", () => {
      if (campo.closest(".campo").classList.contains("campo--erro")) validar();
    });
  });

  function validar() {
    let valido = true;

    if (modoCadastro && campoNome.value.trim().length < 3) {
      definirErro(campoNome, "Digite seu nome completo.");
      valido = false;
    } else {
      definirErro(campoNome, "");
    }

    if (!emailValido(campoEmail.value.trim())) {
      definirErro(campoEmail, "Digite um e-mail válido, como voce@email.com.");
      valido = false;
    } else {
      definirErro(campoEmail, "");
    }

    if (campoSenha.value.length < 6) {
      definirErro(campoSenha, "A senha precisa ter pelo menos 6 caracteres.");
      valido = false;
    } else {
      definirErro(campoSenha, "");
    }

    return valido;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validar()) {
      mensagem.hidden = false;
      mensagem.className = "login__mensagem login__mensagem--erro";
      mensagem.textContent = "Confira os campos destacados.";
      formulario.querySelector("[aria-invalid='true']").focus();
      return;
    }

    try {
      if (lembrar.checked) localStorage.setItem("techcoffee-email", campoEmail.value.trim());
      else localStorage.removeItem("techcoffee-email");
    } catch (erro) {
      /* ignora se o navegador bloquear o armazenamento */
    }

    mensagem.hidden = false;
    mensagem.className = "login__mensagem login__mensagem--sucesso";
    mensagem.textContent = modoCadastro
      ? "Conta criada com sucesso! Redirecionando…"
      : "Login realizado! Redirecionando…";
    botaoEnviar.disabled = true;

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  });
});
