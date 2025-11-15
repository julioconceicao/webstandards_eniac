const API_BASE = "http://localhost:3000";
const talentoSelect = document.getElementById("talentoSelect");
const formBusca = document.getElementById("formBusca");
const resultadoTabela = document.getElementById("resultadoTabela");

// Carregar talentos no select
async function carregarTalentos() {
    const resp = await fetch(`${API_BASE}/talentos`);
    const talentos = await resp.json();

    talentoSelect.innerHTML = "";
    talentos.forEach(t => {
        talentoSelect.innerHTML += `
            <option value="${t.id}">${t.nome} (${t.categoria})</option>
        `;
    });
}

// Buscar membros por talento
formBusca.addEventListener("submit", async (e) => {
    e.preventDefault();

    const talentoID = talentoSelect.value;

    const resp = await fetch(`${API_BASE}/buscar-por-talento/${talentoID}`);
    const membros = await resp.json();

    if (membros.length === 0) {
        resultadoTabela.innerHTML = "<tr><td>Nenhum membro possui esse talento.</td></tr>";
        return;
    }

    resultadoTabela.innerHTML = `
        <tr>
            <th>Nome</th>
            <th>Área</th>
            <th>Email</th>
            <th>Telefone</th>
        </tr>
    `;

    membros.forEach(m => {
        resultadoTabela.innerHTML += `
            <tr>
                <td>${m.nome}</td>
                <td>${m.area}</td>
                <td>${m.email}</td>
                <td>${m.telefone}</td>
            </tr>
        `;
    });
});

// Inicializar
carregarTalentos();
