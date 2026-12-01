const API = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "http://localhost:3000" : "https://upi-senac.onrender.com";



/*------------------------------- Função Carrossel Imagens --------------------------------*/
const imagem = document.getElementById("imagem");
let imagens = ["fotos/imagem_teste_proporcao1.jpg", "fotos/imagem_teste_proporcao2.jpg", "fotos/imagem_teste_proporcao3.jpg", "fotos/imagem_teste_proporcao4.jpg", "fotos/imagem_teste_proporcao5.jpg", "fotos/imagem_teste_proporcao6.jpg", "fotos/imagem_teste_proporcao7.jpg"];
let indice = 0;
if (imagem) {
    imagem.style.transform = "scale(1.075)";
 
    // zoom da primeira imagem
    imagem.style.transition = "transform 8s linear";
    imagem.style.transform = "scale(1.08)";
    setInterval(imagemProxima, 8000);
}
 
function imagemProxima(){
    indice++;
    if(indice >= imagens.length){
        indice = 0;
    }
    // troca instantânea
    imagem.src = imagens[indice];

    // volta ao tamanho normal
    imagem.style.transition = "none";
    imagem.style.transform = "scale(1)";
 
    // força o navegador a aplicar o scale(1)
    void imagem.offsetWidth;
 
    // inicia o zoom novamente
    imagem.style.transition = "transform 8s linear";
    imagem.style.transform = "scale(1.08)";
}
/*------------------------------- Função Carrossel Imagens --------------------------------*/
 


/*------------------------------------- Modo Escuro ---------------------------------------*/
const botaoModoEscuro = document.getElementById("modo-escuro");
if(botaoModoEscuro){
    botaoModoEscuro.addEventListener("click", () => {
        alternarModo();
    })
}
function alternarModo() {
    const escuro = document.body.classList.toggle("modo-escuro");
    localStorage.setItem("modo", escuro ? "escuro" : "claro");
}
document.body.classList.toggle("modo-escuro", localStorage.getItem("modo") === "escuro");
/*------------------------------------- Modo Escuro ---------------------------------------*/



/*---------------------------------- Função Saiba Mais ------------------------------------*/
const botaoSaibaMaisSobre = document.getElementById('saibaMaisSobre');
if(botaoSaibaMaisSobre){
    botaoSaibaMaisSobre.addEventListener("click", () => {
        abrirModal("meuModal")
    })
}
const botaofecharMeuModal = document.getElementById('fecharMeuModal');
if(botaofecharMeuModal){
    botaofecharMeuModal.addEventListener("click", () => {
        fecharModal('meuModal');
    })
}
 function abrirModal(idModal) {
    const modal = document.getElementById(idModal);
    if (modal) {
        modal.style.display = "block";
    }
}
function fecharModal(idModal) {
    const modal = document.getElementById(idModal);
    if (modal) {
        modal.style.display = "none";
    }
}
/*---------------------------------- Função Saiba Mais ------------------------------------*/



/*-------------------------------------- Modal JS -----------------------------------------*/
const botaoHeaderMenu = document.getElementById("botao_header_menu");
const menuModal = document.getElementById("menu_modal");
const botaoFecharMenu = document.getElementById("botao_fechar_menu");
 
// Abrir modal
if(botaoHeaderMenu){
    botaoHeaderMenu.addEventListener("click", () => {
    menuModal.classList.add("active");
});
}
// Fechar modal
if(botaoFecharMenu){
    botaoFecharMenu.addEventListener("click", () => {
    menuModal.classList.remove("active");
});
}

// Fechar ao clicar em um link
const links = document.querySelectorAll(".modal_links a");
links.forEach(link => {
    link.addEventListener("click", () => {
        menuModal.classList.remove("active");
    });
});
 
document.querySelectorAll("[data-href]").forEach(botao => {
    botao.addEventListener("click", () => {
        window.location.href = botao.dataset.href;
    });
});

const botaoConhecer = document.getElementById('botaoConhecer');
const botaoCadastrar = document.getElementById('botaoCadastrar');

if(botaoConhecer){
    botaoConhecer.addEventListener('click', () => {
        window.location.href = '#sobre_a_upi';
    });
}

if(botaoCadastrar){
    botaoCadastrar.addEventListener('click', () => {
        window.location.href = 'cadastro.html';
    });
}

const saibaMais1 = document.getElementById('saibaMais1');
const saibaMais2 = document.getElementById('saibaMais2');

if(saibaMais1){
    saibaMais1.addEventListener('click', () => {
        saibaMais1();
    });
}


if(saibaMais2){
    saibaMais2.addEventListener('click', () => {
        saibaMais2();
    });
}
/*----------------------------------------JS, modal-----------------------------------------*/



/*----- AOS ------*/
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});
/*----- AOS ------*/