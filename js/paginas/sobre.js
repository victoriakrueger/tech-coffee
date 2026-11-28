/* ==========================================================================
   PÁGINA SOBRE NÓS — formulário de contato
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector("#form-contato");
  const nome = document.querySelector("#contato-nome");
  const email = document.querySelector("#contato-email");
  const assunto = document.querySelector("#contato-assunto");
  const mensagem = document.querySelector("#contato-mensagem");

  // Ícones da lista de contato
  document.querySelectorAll("[data-icone]").forEach((elemento) => {
    elemento.innerHTML = ICONES[elemento.dataset.icone];
  });

  function validar() {
    let valido = true;
    const regras = [
      [nome, nome.value.trim().length >= 3, "Digite seu nome."],
      [email, emailValido(email.value.trim()), "Digite um e-mail válido."],
      [assunto, assunto.value !== "", "Escolha um assunto."],
      [mensagem, mensagem.value.trim().length >= 10, "Escreva pelo menos 10 caracteres."],
    ];

    regras.forEach(([campo, ok, texto]) => {
      definirErro(campo, ok ? "" : texto);
      if (!ok) valido = false;
    });

    return valido;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!validar()) {
      formulario.querySelector("[aria-invalid='true']").focus();
      return;
    }

    mostrarToast(`Obrigado, ${nome.value.trim().split(" ")[0]}! Responderemos em até 1 dia útil.`);
    formulario.reset();
  });
});
