const membrosSelect = document.getElementById("membrosSelect");
const talentosSelect = document.getElementById("talentosSelect");
const formAssociar = document.getElementById("formAssociar");
const API_BASE_A = "http://localhost:3000";

async function carregarMembros() {
    try {
        const resp = await fetch(`${API_BASE_A}/membros`);
        const membros = await resp.json();

        membrosSelect.innerHTML = "";
        membros.forEach(m => {
            membrosSelect.innerHTML += `<option value="${m.id}">${m.nome} (${m.area})</option>`;
        });

    } catch (err) {
        console.error(err);
        alert("Erro ao carregar membros.");
    }
}

async function carregarTalentos() {
    try {
        const resp = await fetch(`${API_BASE_A}/talentos`);
        const talentos = await resp.json();

        talentosSelect.innerHTML = "";
        talentos.forEach(t => {
            talentosSelect.innerHTML += `<option value="${t.id}">${t.nome} (${t.categoria})</option>`;
        });

    } catch (err) {
        console.error(err);
        alert("Erro ao carregar talentos.");
    }
}

// Ao carregar a página:
if (membrosSelect && talentosSelect) {
    carregarMembros();
    carregarTalentos();
}

if (formAssociar) {
    formAssociar.addEventListener("submit", async function (e) {
        e.preventDefault();

        const payload = {
            membro_id: parseInt(membrosSelect.value),
            talento_id: parseInt(talentosSelect.value)
        };

        try {
            const resp = await fetch(`${API_BASE_A}/associar`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!resp.ok) throw new Error("Erro ao associar talento");

            alert("Talento associado ao membro com sucesso!");
        } catch (err) {
            console.error(err);
            alert("Erro ao associar talento.");
        }
    });
}