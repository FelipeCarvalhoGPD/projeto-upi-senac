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

const formAdicionarImg = document.getElementById('adicionarImagem');
if(formAdicionarImg){
    formAdicionarImg.addEventListener('submit', async(e)=>{
    e.preventDefault();
 
    const arquivoImg = document.getElementById('arquivoImg').files[0];
    const categoria = document.getElementById('categoria').value;
    if (!arquivoImg) {
        alert('Selecione uma imagem!');
        return;
    }
    if (!categoria) {
        alert('Selecione uma categoria!');
        return;
    }
 
    const dados = new FormData();
    dados.append('arquivoImg', arquivoImg);
    dados.append('categoria', categoria);
 
    try{
        const resp = await fetch('/api/cadastrarImg', {
            method: 'POST',
            body: dados
        })
        const resultado = await resp.json()
        if(!resp.ok){
            throw new Error(resultado.erro)
        }
        alert(resultado.mensagem)
        await chamarImgAdmin('/api/galeria/admin');
        document.getElementById('adicionarImagem').reset();

    }catch(erro){
        console.log(erro)
        alert('erro de conexao, catch')
        }
    })
}


const galeriaAdm = document.getElementById('galeriaAdm')
if(galeriaAdm){
    galeriaAdm.innerHTML = ''
async function chamarImgAdmin(rota = '/api/galeria/admin') {
    try {
        const resp = await fetch(rota);
        const resultado = await resp.json();
        if (!resp.ok) {
            throw new Error(resultado.erro);
        }
        galeriaAdm.innerHTML = '';
        for (let i = 0; i < resultado.length; i++) {
            let srcImagem;
            if (resultado[i].url) {
                srcImagem = resultado[i].url;
            }
            else{
                srcImagem = `/api/imagem/admin/${resultado[i].id}`;
            }
            galeriaAdm.innerHTML += `
                <div class="foto">
                    <img src="${srcImagem}" alt="${resultado[i].categoria}">
                    <button type="click" class="botaoExcluirImagem" data-id="${resultado[i].id}">Excluir</button>
                </div>
            `;
        }
    } catch (erro) {
        alert(erro.message);
    }
}

    chamarImgAdmin();
    
    async function excluir(id){
        try{
            const resp = await fetch('/api/excluir', {
                method: 'POST',
                headers: {'Content-Type':'application/json'},
                body: JSON.stringify({id})
            })
            const resultado = await resp.json();
            if(!resp.ok){
                throw new Error('erro na tentativa de conexão')
            }
            alert(resultado.mensagem)
            await chamarImgAdmin('/api/galeria/admin');
        }catch(erro){
            console.log(erro)
            alert('erro, catch')
            }
        }

    galeriaAdm.addEventListener("click", (evento) => {
        const botao = evento.target.closest(".botaoExcluirImagem");
        if (!botao) return;
        const id = botao.dataset.id;
        excluir(id);
    });
}













/* ---------------- API EXTERNA: WIKIMEDIA COMMONS ---------------- */


/* =====================================================
   API EXTERNA - WIKIMEDIA COMMONS
   BUSCA DE IMAGENS DOS CONCURSOS MILITARES
===================================================== */

const concursos = ["EPCAR", "ESA", "ESPCEX", "EEAR"];

const containerConcursos = document.getElementById("imagens-concursos");
const botoesConcursos = document.getElementById("botoes-concursos");

let imagensSelecionadas = [];

// Verifica se a seção existe na página
if (containerConcursos && botoesConcursos) {

    /* =========================================
       FUNÇÃO PARA BUSCAR IMAGENS
    ========================================= */

    async function BuscarImagens(nome) {

        // Limpa seleções anteriores
        imagensSelecionadas = [];

        containerConcursos.innerHTML = "<p>Buscando imagens...</p>";

        try {

            // Consulta a rota do servidor Node.js
            const resposta = await fetch(
                `/api/buscar-imagens?nome=${encodeURIComponent(nome)}`
            );

            if (!resposta.ok) {
                throw new Error("Erro ao buscar imagens.");
            }

            const imagens = await resposta.json();

            // Limpa os resultados anteriores
            containerConcursos.innerHTML = "";

            // Verifica se existem imagens
            if (imagens.length === 0) {
                containerConcursos.textContent =
                    "Nenhuma imagem encontrada.";

                return;
            }

            /* =========================================
               CRIAÇÃO DOS CARDS
            ========================================= */

            imagens.forEach(imagem => {

                const card = document.createElement("div");
                card.classList.add("card-concurso");

                // Imagem
                const img = document.createElement("img");

                img.src = imagem.imagem;
                img.alt = imagem.titulo;
                img.loading = "lazy";

                // Título
                const titulo = document.createElement("p");

                titulo.textContent = imagem.titulo;

                // Label
                const label = document.createElement("label");

                // Checkbox
                const checkbox = document.createElement("input");

                checkbox.type = "checkbox";
                checkbox.classList.add("selecionar-imagem");

                // Evento de seleção
                checkbox.addEventListener("change", event => {

                    if (event.target.checked) {

                        imagensSelecionadas.push(imagem);

                    } else {

                        imagensSelecionadas = imagensSelecionadas.filter(
                            item => item !== imagem
                        );

                    }

                    console.log(
                        "Imagens selecionadas:",
                        imagensSelecionadas
                    );

                });

                label.append(checkbox, " Selecionar");

                // Link da fonte
                const link = document.createElement("a");

                link.href = imagem.pagina;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Ver fonte";

                // Montagem do card
                card.append(img, titulo, label, link);

                containerConcursos.appendChild(card);

            });

        } catch (erro) {

            containerConcursos.textContent =
                "Erro ao buscar imagens.";

            console.error("Erro na API Wikimedia:", erro);

        }

    }


    /* =========================================
       CRIAÇÃO DOS BOTÕES
    ========================================= */

    concursos.forEach(nome => {

        const botao = document.createElement("button");

        botao.textContent = nome;

        botao.addEventListener("click", () => {

            BuscarImagens(nome);

        });

        botoesConcursos.appendChild(botao);

    });

}

/* =====================================================
   FIM - WIKIMEDIA COMMONS
===================================================== */


/* --------------------------------------------------------------- */
