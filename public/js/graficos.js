const grafico = document.getElementById('grafico')
 
function carregarGraficos(){
    grafico.src= '/api/graficos'
}
 
carregarGraficos()

const btnGerarPDF = document.getElementById("btnGerarPDF");
 
btnGerarPDF.addEventListener("click", () => {
    window.location.href = "/api/admin/pdf";
});



function carregarGraficos(ano = '') {
    grafico.src = `/api/graficos?ano=${ano}&t=${Date.now()}`;
}

const filtroAno = document.getElementById('filtro_ano');
const botaoFiltro = document.getElementById('botao_filtro_ano');

botaoFiltro.addEventListener('click', () => {
    carregarGraficos(filtroAno.value);
});
