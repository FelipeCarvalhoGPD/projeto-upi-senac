const formContate = document.getElementById('formcadastro');
formContate.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const sobrenome = document.getElementById('sobrenome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;
    const dadosContate = {
        nome: nome,
        sobrenome: sobrenome,
        email: email,
        telefone: telefone
    }
    try{
        const resp = await fetch('/api/contate', {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dadosContate)
        });
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.error)
        }
        formContate.reset();
        alert(`Agradecemos sua confiança ${resultado.nome}, entraremos em contato em 2 dias uteis para darmos continuidade na matrícula`)
    }
    catch(erro){
        alert(erro.message)
    }
});

const telefoneContato = document.getElementById("telefone")
if (telefoneContato) {
    telefoneContato.addEventListener("input", () => {
        let valor2 = telefoneContato.value.replace(/\D/g, "");
        if(valor2.length <= 11){
            valor2 = valor2.replace(/^(\d{2})(\d{1})(\d{4})(\d{4})$/,"($1) $2 $3-$4");
        }
        telefoneContato.value = valor2;
    });
}