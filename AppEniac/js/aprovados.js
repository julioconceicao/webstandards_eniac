const API_BASE_AP = "http://localhost:3000";
const tabelaAprovados = document.getElementById("tabelaAprovados");

async function carregarMembrosAprovados() {
    try {
        const resp = await fetch(`${API_BASE_AP}/membros`);
        const membros = await resp.json();

        if (!membros.length) {
            tabelaAprovados.innerHTML = "<tr><td>Não há membros aprovados ainda.</td></tr>";
            return;
        }

        tabelaAprovados.innerHTML = `
            <tr>
                <th>Nome</th>
                <th>Área</th>
                <th>Telefone</th>
                <th>Email</th>
            </tr>
        `;

        membros.forEach(m => {
            tabelaAprovados.innerHTML += `
                <tr>
                    <td>${m.nome}</td>
                    <td>${m.area}</td>
                    <td>${m.telefone || "-"}</td>
                    <td>${m.email || "-"}</td>
                </tr>
            `;
        });

    } catch (err) {
        console.error(err);
        tabelaAprovados.innerHTML = "<tr><td>Erro ao carregar membros aprovados.</td></tr>";
    }
}

carregarMembrosAprovados();
