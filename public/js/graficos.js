const grafico = document.getElementById('grafico')
const loading = document.getElementById('loading_graficos');



function mostrarLoading() {
    document.getElementById("loading_graficos").style.display = "flex";
}
function esconderLoading() {
    document.getElementById("loading_graficos").style.display = "none";
}
 


function carregarGraficos(){
    grafico.src= '/api/graficos'
}
function carregarGraficos(ano = '') {
    mostrarLoading();
    grafico.src = `/api/graficos?ano=${ano}&t=${Date.now()}`;
}



grafico.onload = () => {
    console.log('Imagem carregada com sucesso!');
    esconderLoading();
};

grafico.onerror = () => {
    console.log('Erro ao carregar a imagem!');
    esconderLoading();
    alert('Erro ao carregar os gráficos.');
};

carregarGraficos()



const btnGerarPDF = document.getElementById("btnGerarPDF");
btnGerarPDF.addEventListener("click", () => {
    window.location.href = "/api/admin/pdf";
});



const filtroAno = document.getElementById('filtro_ano');
const botaoFiltro = document.getElementById('botao_filtro_ano');
botaoFiltro.addEventListener('click', () => {
    carregarGraficos(filtroAno.value);
});
