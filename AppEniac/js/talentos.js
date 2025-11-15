const formTalento = document.getElementById("formTalento");
const API_BASE_T = "http://localhost:3000";

if (formTalento) {
    formTalento.addEventListener("submit", async function (e) {
        e.preventDefault();

        const novoTalento = {
            nome: document.getElementById("nomeTalento").value,
            categoria: document.getElementById("categoria").value,
            nivel: document.getElementById("nivel").value,
            descricao: document.getElementById("descricao").value
        };

        try {
            const resp = await fetch(`${API_BASE_T}/talentos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoTalento)
            });

            if (!resp.ok) throw new Error("Erro ao salvar talento");

            alert("Talento cadastrado com sucesso!");
            window.location.href = "index.html";
        } catch (err) {
            console.error(err);
            alert("Erro ao cadastrar talento.");
        }
    });
}
