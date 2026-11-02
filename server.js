import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser"
import helmet from "helmet";
import rateLimit from "express-rate-limit"
import mysql from "mysql2/promise";
import "dotenv/config";
import { readFileSync } from "node:fs";

const app = express();
const TEMPO_SESSAO = 15;
const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("Faltou criar o segredo JWT")
}

/* Sugestão da ordem dos códigos e estruturação dos middllewares (CHAT-GPT) */

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

/*----------------------- Sobre a verificação de admin logado ---------------------*/

const opcoesCookies = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: TEMPO_SESSAO * 60 * 1000,
    path: "/"
};

const opcoesLimparCookie = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/"
};

function verificarAdmin(req, res, next) {
    const token = req.cookies?.acess_token;
    if(!token){
        return res.redirect('/login.html');
    }
    try{
        const dados = jwt.verify(token, process.env.JWT_SECRET);
        req.adminId = dados.sub;
        return next();
    }catch(erro) {
        res.clearCookie('acess_token', opcoesLimparCookie);
        return res.redirect('/login.html');
    }
}

const paginasAdmin = [
    '/admin.html',
    '/admin_mensagens.html',
    '/admin_consultas.html',
    '/admin_galeria.html'
];

paginasAdmin.forEach((pagina) => {
    app.get(pagina, verificarAdmin, (req, res) => {
        res.sendFile(pagina.slice(1), {
            root: "paginas_administrativas"
        });
    });
});

app.post("/api/logout", (req, res) => {
    res.clearCookie("acess_token", opcoesLimparCookie);
    return res.sendStatus(200);
});

app.use(express.static('public'));

/* Sugestão da ordem dos códigos e estruturação dos middllewares (CHAT-GPT) */
/*---------------------------------------------------------------------------*/


/*-------------------------- Sobre banco de dados ----------------------*/

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: Number(process.env.DB_PORT) || 3306,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
        ca: readFileSync(process.env.DB_SSL_CA_PATH || "./ca.pem"),
        rejectUnauthorized: true
    },
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
});

async function consultar(sql, valores = []) {
    const [resultado] = await pool.execute(sql, valores);
    return resultado;
}

async function buscarEmail(emailAcesso) {
    const resultado = await consultar(
        "SELECT * FROM administradores WHERE email = ?",
        [emailAcesso]
    );

    return resultado[0];
}
/*-------------------------- Sobre banco de dados ----------------------*/

function login(res, usuario) {
    const token = jwt.sign(
        { sub: String(usuario.id)},
        process.env.JWT_SECRET,
        { expiresIn: `${TEMPO_SESSAO}m`}
    );

    res.cookie("acess_token", token, opcoesCookies);

    return res.status(200).json({
        mensagem: "Acesso autorizado"
    });
}

app.post('/api/contate', async (req, res) => {
    try {
        const {nome, sobrenome, email, telefone} = req.body;

        if (
            typeof nome !== 'string' || !nome.trim() ||
            typeof sobrenome !== 'string' || !sobrenome.trim() ||
            typeof email !== 'string' || !email.trim() ||
            typeof telefone !== 'string' || !telefone.trim()
        ) {
            return res.status(400).json({error:'preencha todos os campos.'})
        }

        const sql = `
        INSERT INTO alunos (nome, sobrenome, email, telefone) VALUES (?, ?, ?, ?)
        `;

        const resultado = await consultar(sql, [
            nome.trim(),
            sobrenome.trim(),
            email.trim(),
            telefone.trim()
        ]);

        return res.status(201).json({
            mensagem: 'cadastro realizado',
            id: resultado.insertId,
            nome: nome.trim()
        });
    }
    catch(error) {
        if(error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({error: 'Email já cadastrado'})
        }

        console.error("Erro no cadastro:", error);

        return res.status(500).json({
            error: 'erro de conexão'
        });
    }
});



app.post('/api/mensagens', async (req, res) => {
    try{
        const { nome, email, telefone, mensagem } = req.body;
        if (
            typeof nome !== 'string' || !nome.trim() ||
            typeof email !== 'string' || !email.trim() ||
            typeof telefone !== 'string' || !telefone.trim() ||
            typeof mensagem !== 'string' || !mensagem.trim()
        ) {
            return res.status(400).json({error:'preencha todos os campos.'})
        }
        const sql = `
        INSERT INTO mensagens (nome, email, telefone, mensagem) VALUES (?, ?, ?, ?)
        `;

        const resultado = await consultar(sql, [
            nome.trim(),
            email.trim(),
            telefone.trim(),
            mensagem.trim()
        ]);

        return res.status(201).json({
            mensagem: 'Mensagem enviada',
            id: resultado.insertId,
            nome: nome.trim()
        });

    } catch(error) {
        console.error("Erro ao enviar", error);
        return res.status(500).json({
            error: 'erro de conexão'
        });
    }
});

app.get("/api/mensagens", verificarAdmin, async (req, res) => {
    try {
        const sql = 'SELECT * FROM mensagens ORDER BY id DESC';
        const resultado = await consultar(sql);

        return res.status(200).json(resultado);
    } catch (error) {
        console.error('Erro ao buscar mensagens:', error);
        return res.status(500).json({
            error: 'Erro ao buscar mensagens.'
        });
    }
});





app.post('/api/admin/adicionarImg', verificarAdmin, async (req, res) => {
    try {
        const { url, categoria } = req.body;
        if (!url || !categoria) {
            return res.status(400).json({ erro: 'preencha todos os campos.' });
        }
        const sql = `
            INSERT INTO galeria (url, categoria)
            VALUES (?, ?)
        `;
        const resultado = await consultar(sql, [
            url.trim(),
            categoria.trim(),
        ]);
        res.json(resultado);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'erro de conexão' });
    }
});

app.get('/api/galeria', async (req, res) => {
    try {
        const resultado = await consultar('SELECT * FROM galeria');
        res.json(resultado);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao consultar o banco' });
    }
});

app.get('/api/galeria/todas', async (req, res) => {
    try {
        const resultado = await consultar(
            'SELECT * FROM galeria'
        )
        res.status(200).json(resultado)
    } catch (erro){
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})

app.get('/api/galeria/atividades', async (req, res) => {
    try {
        const resultado = await consultar(
            'SELECT * FROM galeria WHERE categoria = "atividades"'
        )
        res.status(200).json(resultado)
    } catch (erro){
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})

app.get('/api/galeria/eventos', async (req, res) => {
    try {
        const resultado = await consultar(
            'SELECT * FROM galeria WHERE categoria = "eventos"'
        )
        res.status(200).json(resultado)
    } catch (erro){
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})
app.get('/api/galeria/projetos', async (req, res) => {
    try {
        const resultado = await consultar(
            'SELECT * FROM galeria WHERE categoria = "projetos"'
        )
        res.status(200).json(resultado)
    } catch (erro){
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})
app.get('/api/galeria/esportes', async (req, res) => {
    try {
        const resultado = await consultar(
            'SELECT * FROM galeria WHERE categoria = "esportes"'
        )
        res.status(200).json(resultado)
    } catch (erro){
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})
app.get('/api/galeria/preMilitar', async (req, res) => {
    try {
        const resultado = await consultar(
            'SELECT * FROM galeria WHERE categoria = "preMilitar"'
        )
        res.status(200).json(resultado)
    } catch (erro){
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})
app.get('/api/galeria/mirins', async (req, res) => {
    try {
        const resultado = await consultar(
            'SELECT * FROM galeria WHERE categoria = "mirins"'
        )
        res.status(200).json(resultado)
    } catch (erro){
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})



app.get('/api/admin/contagem', verificarAdmin, async (req, res) => {
    try{
        const resultado = await consultar(
        'SELECT COUNT(*) AS total FROM alunos'
    );
    res.json(resultado[0])
    } catch(erro){
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})

app.get('/api/admin/alfabetica', verificarAdmin, async (req, res) => {
    try{
        const resultado = await consultar(
        'SELECT * FROM alunos ORDER BY nome ASC'
    );
    res.json(resultado)
    } catch(erro){
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})

app.get('/api/admin/desalfabetica', verificarAdmin, async (req, res) => {
    try{
        const resultado = await consultar(
        'SELECT * FROM alunos ORDER BY nome DESC'
    );
    res.json(resultado)
    } catch(erro){
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})

app.get('/api/admin/cronologica', verificarAdmin, async (req, res) => {
    try{
        const resultado = await consultar(
        'SELECT * FROM alunos ORDER BY id ASC'
    );
    res.json(resultado)
    } catch(erro){
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})

app.get('/api/admin/cronologicaInversa', verificarAdmin, async (req, res) => {
    try{
        const resultado = await consultar(
        'SELECT * FROM alunos ORDER BY id DESC'
    );
    res.json(resultado)
    } catch(erro){
        res.status(500).json({
            erro: 'Erro ao consultar o banco'
        })
    }
})



const limiteLogin = rateLimit({
    windowMs: 900000,
    limit: 5,
    message: { error: "Tentativas excedidas. Aguarde 15 minutos."}
});

app.post('/api/login', limiteLogin, async (req, res) => {
    try {
        const emailAcesso = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const senhaAcesso = typeof req.body?.senha === 'string' ? req.body.senha : '';

        const user = await buscarEmail(emailAcesso);
        const verificar = user && await bcrypt.compare(senhaAcesso, user.senha);

        if (!verificar) {
            return res.status(401).json({error: "Email ou senha inválidos."});
        }

        return login(res, user);

    } catch (erro) {
        console.error("Erro no login:", erro);

        return res.status(500).json({
            error: "Erro interno ao realizar login."
        });
    }
});

const servidor = app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

servidor.on("error", (erro) => {
    console.error("Erro ao iniciar servidor:", erro);
});