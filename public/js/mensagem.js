const formMensagem = document.getElementById('formMensagem');
formMensagem.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone_contato').value;
    const mensagem = document.getElementById('mensagem').value;
    const dadosMensagem = {
        nome: nome,
        email: email,
        telefone: telefone,
        mensagem: mensagem
        
    }
    try{
        const resp = await fetch('/api/mensagens', {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dadosMensagem)
        });
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.error)
        }
        formMensagem.reset();
        alert(`${resultado.nome}, estaremos fazendo o possível para responder a sua mensagem!`)
    }
    catch(erro){
        alert(erro.message)
    }
});

const telefone = document.getElementById("telefone_contato");
if (telefone) {
    telefone.addEventListener("input", () => {
        let valor1 = telefone.value.replace(/\D/g, "");
        if(valor1.length <= 11){
            valor1 = valor1.replace(/^(\d{2})(\d{1})(\d{4})(\d{4})$/,"($1) $2 $3-$4");
        }
        telefone.value = valor1;
    });
}