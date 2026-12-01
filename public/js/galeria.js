const div =  document.getElementById('div_galeria') ; 
async function chamarImg(rota = '/api/galeria') {
    try {
        const resp = await fetch(rota);
        const resultado = await resp.json();
        if (!resp.ok) {
            throw new Error(resultado.erro);
        }
        div.innerHTML = '';
        for (let i = 0; i < resultado.length; i++) {
            let srcImagem;
             if (resultado[i].url) {
                srcImagem = resultado[i].url;
            }
            else{
                srcImagem = `/api/imagem/${resultado[i].id}`;
            }
            div.innerHTML += `
                <div class="foto">
                    <img src="${srcImagem} " alt=" ${resultado[i].categoria}">
                </div>
            `;
        }
    } catch (erro) {
        alert(erro.message);
    }
}
chamarImg();

const botaoTodas = document.getElementById("filtrarTodas")
if(botaoTodas){
    botaoTodas.addEventListener("click", () => {
        chamarImg('/api/galeria/todas')
    })
}
const botaoAtividades = document.getElementById("filtrarAtividade")
if(botaoAtividades){
    botaoAtividades.addEventListener("click", () => {
        chamarImg('/api/galeria/atividades')
    })
}
const botaoEventos = document.getElementById("filtrarEventos")
if(botaoEventos){
    botaoEventos.addEventListener("click", () => {
        chamarImg('/api/galeria/eventos')
    })
}
const botaoProjetos = document.getElementById("filtrarProjetos")
if(botaoProjetos){
    botaoProjetos.addEventListener("click", () => {
        chamarImg('/api/galeria/projetos')
    })
}
const botaoEsportes = document.getElementById("filtrarEsportes")
if(botaoEsportes){
    botaoEsportes.addEventListener("click", () => {
        chamarImg('/api/galeria/esportes')
    })
}
const botaoPremilitar = document.getElementById("filtrarPremilitar")
if(botaoPremilitar){
    botaoPremilitar.addEventListener("click", () => {
        chamarImg('/api/galeria/preMilitar')
    })
}
const botaoMirins = document.getElementById("filtrarMirins")
if(botaoMirins){
    botaoMirins.addEventListener("click", () => {
        chamarImg('/api/galeria/mirins')
    })
}