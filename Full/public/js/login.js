const formLogin = document.getElementById('formLogin');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const mensagem = document.getElementById('mensagem');

function mostrarMensagem(texto, tipo = 'sucesso') {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dadosLogin = {
        email: email.value.trim(),
        senha: senha.value
    };

    try {
        const resposta = await fetch('http://localhost:3000/api/usuarios/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosLogin)
        });

        const texto = await resposta.text();
        const resultado = texto ? JSON.parse(texto) : {};

        if (!resposta.ok) {
            throw new Error(resultado.info || resultado.erro || 'E-mail ou senha incorretos.');
        }

        mostrarMensagem('Login realizado! Redirecionando...');
        localStorage.setItem('usuarioLogado', JSON.stringify(resultado));

        setTimeout(() => {
            window.location.href = 'http://localhost:3000/index.html';
        }, 1000);

    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});

