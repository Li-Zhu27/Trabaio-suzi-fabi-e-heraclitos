const formulario = document.getElementById("cadastroForm");

formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!formulario.reportValidity()) {
        return;
    }

    await enviarFormulario();
});

async function enviarFormulario() {
    try {
        const resposta = await fetch(formulario.action, {
            method: "POST",
            body: new FormData(formulario)
        });

        if (!resposta.ok) {
            throw new Error("Falha no servidor");
        }

        // Cadastro enviado com sucesso
        window.location.href = "sucesso.html";

    } catch (erro) {
        // Exibe o erro somente se o envio falhar
        document.getElementById("erroEnvio").style.display = "flex";
    }
}

function tentarNovamente() {
    document.getElementById("erroEnvio").style.display = "none";
    enviarFormulario();
}

function fecharErro() {
    document.getElementById("erroEnvio").style.display = "none";
}