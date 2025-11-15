const tabela = document.getElementById("tabela");
const formMembro = document.getElementById("formMembro");
const API_BASE = "http://localhost:3000";

// ------------------------------------------
// LISTAR INSCRIÇÕES PENDENTES
// ------------------------------------------
async function carregarInscricoes() {
    if (!tabela) return; // só executa na página de lista

    try {
        const resp = await fetch(`${API_BASE}/inscricoes`);
        const inscricoes = await resp.json();

        tabela.innerHTML = `
            <tr>
                <th>Nome</th>
                <th>Área</th>
                <th>Ação</th>
            </tr>
        `;

        inscricoes.forEach(i => {
            tabela.innerHTML += `
                <tr>
                    <td>${i.nome}</td>
                    <td>${i.area}</td>
                    <td><button onclick="aprovar(${i.id})">Aprovar Membro</button></td>
                </tr>
            `;
        });

    } catch (err) {
        console.error(err);
        tabela.innerHTML = "<tr><td colspan='3'>Erro ao carregar inscrições.</td></tr>";
    }
}

// ------------------------------------------
// APROVAR INSCRIÇÃO COMO MEMBRO
// ------------------------------------------
async function aprovar(id) {
    if (!confirm("Deseja aprovar este inscrito como membro?")) return;

    try {
        const resp = await fetch(`${API_BASE}/aprovar/${id}`, {
            method: "POST"
        });

        if (!resp.ok) throw new Error("Erro ao aprovar.");

        alert("Membro aprovado com sucesso!");
        carregarInscricoes();
    } catch (err) {
        console.error(err);
        alert("Erro ao aprovar membro.");
    }
}

// Chama ao carregar página de lista-inscricoes.html
carregarInscricoes();

// ------------------------------------------
// CADASTRO MANUAL DE MEMBRO
// ------------------------------------------
if (formMembro) {
    formMembro.addEventListener("submit", async function (e) {
        e.preventDefault();

        const novoMembro = {
            nome: document.getElementById("nome").value,
            telefone: document.getElementById("telefone").value,
            email: document.getElementById("email").value,
            area: document.getElementById("area").value
        };

        try {
            const resp = await fetch(`${API_BASE}/membros`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(novoMembro)
            });

            if (!resp.ok) throw new Error("Erro ao salvar membro");

            alert("Membro cadastrado com sucesso!");
            window.location.href = "index.html";
        } catch (err) {
            console.error(err);
            alert("Erro ao cadastrar membro.");
        }
    });
}
