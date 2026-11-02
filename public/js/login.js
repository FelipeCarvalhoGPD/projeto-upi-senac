const formlogin = document.getElementById('formlogin');
formlogin.addEventListener('submit', async (e) => {
    e.preventDefault();
 
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const dadosLogin = {
    email: email,
    senha: senha
};
    try{
        const resp = await fetch('/api/login', {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify(dadosLogin)
        });
        const resultado = await resp.json();
        if(!resp.ok){
            throw new Error(resultado.error)
        }
        alert('Acesso autorizado');
        location.href = "admin.html"
    }
    catch(erro){
        alert('erro ao acessar a página de adm')
    }
})

/*---------------------------------- Função Exibir Senha ----------------------------------*/
const olho = document.getElementById("olho");
if (olho) {
    olho.addEventListener("click", mostrarSenha);
}
function mostrarSenha() {
    let senha = document.getElementById("senha");
    let olho = document.getElementById("olho");
    if (senha.type === "password") {
        senha.type = "text";
        olho.innerHTML = '<i class="fa-regular fa-eye"></i>';
    } else {
        senha.type = "password";
        olho.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
    }
}
/*---------------------------------- Função Exibir Senha ----------------------------------*/