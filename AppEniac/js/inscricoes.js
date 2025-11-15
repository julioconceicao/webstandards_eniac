const formInscricao = document.getElementById("formInscricao");

if (formInscricao) {
    formInscricao.addEventListener("submit", async function (e) {
        e.preventDefault();

        const novaInscricao = {
            nome: document.getElementById("nome").value,
            telefone: document.getElementById("telefone").value,
            email: document.getElementById("email").value,
            area: document.getElementById("area").value,
            habilidades: document.getElementById("habilidades").value
        };

        try {
            const resp = await fetch("http://localhost:3000/inscricoes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novaInscricao)
            });

            if (!resp.ok) throw new Error("Erro ao salvar inscrição");

            alert("Inscrição enviada com sucesso!");
            window.location.href = "index.html";
        } catch (err) {
            console.error(err);
            alert("Ocorreu um erro ao enviar a inscrição.");
        }
    });
}
