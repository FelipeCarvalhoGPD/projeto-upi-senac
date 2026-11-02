/*Função com áuxilio do CHAT GPT*/
document.addEventListener("DOMContentLoaded", () => {
    const botaoSair = document.getElementById("botao_header_sair");
    if(botaoSair){
        botaoSair.addEventListener("click", logoutAdmin);
    }
});

async function logoutAdmin(){
    try{
        const resposta = await fetch("/api/logout", {
            method: "POST",
            credentials: "same-origin"
        });
        if (!resposta.ok) {
            throw new Error("Falha ao encerrar a sessão");
        }
        window.location.replace("/login.html");
    }catch(erro) {
        console.error("Erro no logout:", erro);
        alert("Erro ao sair. Confira o console do navegador.");
    }
}
/*Função com áuxilio do CHAT GPT*/

/*Função exibir mensagems na página de a=dmin*/
fetch('/api/mensagens')
    .then(resp => resp.json())
    .then(mensagens => {
        const lista = document.getElementById('listaMensagens');
        if(!lista) return;
        mensagens.forEach(mensagem => {
            lista.innerHTML += `
                <div class="card_mensagem">
                    <h1>Mensagem #${mensagem.id}</h1>
                    <hr>
                    <h3>Nome: ${mensagem.nome}</h3>
                    <h2>Email: ${mensagem.email}</h2>
                    <h2>Telefone: ${mensagem.telefone}</h2>
                    <h2 class="conteudo_mensagem">Mensagem:<br><p>${mensagem.mensagem}</p></h2>
                </div>
            `;
        });
    })
.catch(erro => console.error(erro));
/*Função exibir mensagems na página de a=dmin*/

/*
const formAdicionarImg = document.getElementById('formAdicionarImg');
formAdicionarImg.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = document.getElementById('url').value;
    const categoria = document.getElementById('categoria').value;
    const dadosImg = {
        url: url,
        categoria: categoria
    };
    try {
        const resp = await fetch('/api/admin/adicionarImg', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosImg)
        });
        const resultado = await resp.json();
        if (!resp.ok) {
            throw new Error(resultado.erro);
        }
        formAdicionarImg.reset();
        alert('imagem adicionada');
    } catch (erro) {
        alert(erro.message);
    }
});
*/


const exibirInsercoes = document.getElementById('exibirInsercoes');

const botaoTodas = document.getElementById("botaoTodas");
if(botaoTodas){
    botaoTodas.addEventListener("click", () => {
        Contagem()
    })
}
const botaoAlfabetica = document.getElementById("botaoAlfabetica");
if(botaoAlfabetica){
    botaoAlfabetica.addEventListener("click", () => {
        Alfabetica()
    })
}
const botaoDesalfabetica = document.getElementById("botaoDesalfabetica");
if(botaoDesalfabetica){
    botaoDesalfabetica.addEventListener("click", () => {
        Desalfabetica()
    })
}
const botaoCronologica = document.getElementById("botaoCronologica");
if(botaoCronologica){
    botaoCronologica.addEventListener("click", () => {
        Cronologica()
    })
}
const botaoCronologicaInversa = document.getElementById("botaoCronologicaInversa");
if(botaoCronologicaInversa){
    botaoCronologicaInversa.addEventListener("click", () => {
        CronologicaInversa()
    })
}


async function Contagem() {
    try{
        const resp = await fetch ('/api/admin/contagem');
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.erro)
        }
        exibirInsercoes.style.backgroundColor = 'rgb(235, 235, 235)';
        exibirInsercoes.innerHTML = `
        <div class="resp_insercoes">
            <p>O número de registros total de alunos é: ${resultado.total}</p>
        </div>
        `
    }
    catch(erro){
        alert(erro.message)
    }
}

async function Alfabetica() {
    try{
        const resp = await fetch ('/api/admin/alfabetica');
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.erro)
        }
        exibirInsercoes.style.backgroundColor = 'rgb(235, 235, 235)';
        exibirInsercoes.innerHTML = '';
        for(let i = 0; i<resultado.length; i++){
        exibirInsercoes.innerHTML += `
            <div class="resp_insercoes">
                <p>ID: ${resultado[i].id}</p>
                <p>Nome: ${resultado[i].nome}</p>
            </div>
        `
        }
    }
    catch(erro){
        alert(erro.message)
    }
}

async function Desalfabetica () {
    try{
        const resp = await fetch ('/api/admin/desalfabetica');
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.erro)
        }
        exibirInsercoes.style.backgroundColor = 'rgb(235, 235, 235)';
        exibirInsercoes.innerHTML = '';
        for(let i = 0; i<resultado.length; i++){
            exibirInsercoes.innerHTML += `
                <div class="resp_insercoes">
                    <p>ID: ${resultado[i].id}</p>
                    <p>Nome: ${resultado[i].nome}</p>
                </div>
                `
        } 
    }
    catch(erro){
        alert(erro.message)
    }
}

async function Cronologica() {
    try{
        const resp = await fetch ('/api/admin/cronologica');
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.erro)
        }
        exibirInsercoes.style.backgroundColor = 'rgb(235, 235, 235)';
        exibirInsercoes.innerHTML = '';
        for(let i = 0; i<resultado.length; i++){
        exibirInsercoes.innerHTML += `
            <div class="resp_insercoes">
                <p>ID: ${resultado[i].id}</p>
                <p>Nome: ${resultado[i].nome}</p>
            </div>
        `
        }
    }
    catch(erro){
        alert(erro.message)
    }
}

async function CronologicaInversa() {
    try{
        const resp = await fetch ('/api/admin/cronologicaInversa');
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.erro)
        }
        exibirInsercoes.style.backgroundColor = 'rgb(235, 235, 235)';
        exibirInsercoes.innerHTML = '';
        for(let i = 0; i<resultado.length; i++){
        exibirInsercoes.innerHTML += `
            <div class="resp_insercoes">
                <p>ID: ${resultado[i].id}</p>
                <p>Nome: ${resultado[i].nome}</p>
            </div>
        `
        }
    }
    catch(erro){
        alert(erro.message)
    }
}

