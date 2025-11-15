const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

// ---------------------------------------------------
// BANCO DE DADOS
// ---------------------------------------------------
const db = new sqlite3.Database("./database.db", (err) => {
    if (err) console.error("Erro ao conectar ao banco:", err);
    else console.log("Banco conectado com sucesso.");
});

// Criar tabelas caso não existam
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS inscricoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        telefone TEXT,
        email TEXT,
        area TEXT,
        habilidades TEXT,
        status TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS membros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        telefone TEXT,
        email TEXT,
        area TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS talentos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        categoria TEXT,
        nivel TEXT,
        descricao TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS membro_talentos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        membro_id INTEGER,
        talento_id INTEGER
    )`);
});

// ---------------------------------------------------
// ROTAS DA API
// ---------------------------------------------------

// --------------------------
// INSCRIÇÕES
// --------------------------
app.get("/inscricoes", (req, res) => {
    db.all("SELECT * FROM inscricoes", (err, rows) => {
        if (err) res.status(500).send(err);
        else res.json(rows);
    });
});

app.post("/inscricoes", (req, res) => {
    const { nome, telefone, email, area, habilidades } = req.body;

    db.run(
        `INSERT INTO inscricoes (nome, telefone, email, area, habilidades, status) VALUES (?, ?, ?, ?, ?, 'PENDENTE')`,
        [nome, telefone, email, area, habilidades],
        function (err) {
            if (err) res.status(500).send(err);
            else res.json({ id: this.lastID });
        }
    );
});

// --------------------------
// APROVAR INSCRIÇÃO COMO MEMBRO
// --------------------------
app.post("/aprovar/:id", (req, res) => {
    const id = req.params.id;

    db.get("SELECT * FROM inscricoes WHERE id = ?", [id], (err, inscricao) => {
        if (err || !inscricao) return res.status(404).send("Inscrição não encontrada.");

        db.run(
            `INSERT INTO membros (nome, telefone, email, area) VALUES (?, ?, ?, ?)`,
            [inscricao.nome, inscricao.telefone, inscricao.email, inscricao.area],
            function (err2) {
                if (err2) return res.status(500).send(err2);

                db.run("DELETE FROM inscricoes WHERE id = ?", [id]);
                return res.send("Membro aprovado com sucesso!");
            }
        );
    });
});

// --------------------------
// MEMBROS
// --------------------------
app.get("/membros", (req, res) => {
    db.all("SELECT * FROM membros", (err, rows) => {
        if (err) res.status(500).send(err);
        else res.json(rows);
    });
});

app.post("/membros", (req, res) => {
    const { nome, telefone, email, area } = req.body;

    db.run(
        `INSERT INTO membros (nome, telefone, email, area) VALUES (?, ?, ?, ?)`,
        [nome, telefone, email, area],
        function (err) {
            if (err) res.status(500).send(err);
            else res.json({ id: this.lastID });
        }
    );
});

// --------------------------
// TALENTOS
// --------------------------
app.get("/talentos", (req, res) => {
    db.all("SELECT * FROM talentos", (err, rows) => {
        if (err) res.status(500).send(err);
        else res.json(rows);
    });
});

app.post("/talentos", (req, res) => {
    const { nome, categoria, nivel, descricao } = req.body;

    db.run(
        `INSERT INTO talentos (nome, categoria, nivel, descricao) VALUES (?, ?, ?, ?)`,
        [nome, categoria, nivel, descricao],
        function (err) {
            if (err) res.status(500).send(err);
            else res.json({ id: this.lastID });
        }
    );
});

// --------------------------
// ASSOCIAR TALENTO
// --------------------------
app.post("/associar", (req, res) => {
    const { membro_id, talento_id } = req.body;

    db.run(
        `INSERT INTO membro_talentos (membro_id, talento_id) VALUES (?, ?)`,
        [membro_id, talento_id],
        function (err) {
            if (err) res.status(500).send(err);
            else res.send("Talento associado com sucesso");
        }
    );
});

// --------------------------
// BUSCAR MEMBROS POR TALENTO
// --------------------------
app.get("/buscar-por-talento/:talento_id", (req, res) => {
    const talentoID = req.params.talento_id;

    const sql = `
        SELECT m.id, m.nome, m.email, m.telefone, m.area
        FROM membros m
        JOIN membro_talentos mt ON mt.membro_id = m.id
        WHERE mt.talento_id = ?
    `;

    db.all(sql, [talentoID], (err, rows) => {
        if (err) return res.status(500).send(err);
        return res.json(rows);
    });
});


// ---------------------------------------------------
// INICIAR SERVIDOR
// ---------------------------------------------------
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
