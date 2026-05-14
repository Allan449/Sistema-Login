const USUARIO_CORRETO = "admin@sistema.com";
const SENHA_CORRETA = "Admin@2026"; // Senha padrão para testes

const formLogin = document.getElementById('form-login');
const telaLogin = document.getElementById('container-login');
const telaDashboard = document.getElementById('container-dashboard');

const inEmail = document.getElementById('input-email');
const inSenha = document.getElementById('input-senha');
const btnOlho = document.getElementById('btn-mostrar-senha');

const barraForca = document.getElementById('barra-forca');
const progressoForca = document.getElementById('progresso-forca');
const textoForca = document.getElementById('texto-forca');

btnOlho.addEventListener('click', () => {
    const tipoAtual = inSenha.getAttribute('type');
    inSenha.setAttribute('type', tipoAtual === 'password' ? 'text' : 'password');
    btnOlho.innerText = tipoAtual === 'password' ? '🔒' : '👁️';
});

inSenha.addEventListener('input', () => {
    const senha = inSenha.value;
    
    if (senha.length === 0) {
        barraForca.classList.add('oculto');
        textoForca.classList.add('oculto');
        return;
    }

    barraForca.classList.remove('oculto');
    textoForca.classList.remove('oculto');

    let pontuacao = 0;
    if (senha.length >= 8) pontuacao++;
    if (/[A-Z]/.test(senha)) pontuacao++;
    if (/[0-9]/.test(senha)) pontuacao++;
    if (/[^A-Za-z0-9]/.test(senha)) pontuacao++;

    if (pontuacao <= 1) {
        progressoForca.style.width = "25%";
        progressoForca.style.backgroundColor = "#ef4444";
        textoForca.innerText = "Força: Fraca 🔴";
    } else if (pontuacao === 2 || pontuacao === 3) {
        progressoForca.style.width = "60%";
        progressoForca.style.backgroundColor = "#eab308";
        textoForca.innerText = "Força: Média 🟡";
    } else if (pontuacao === 4) {
        progressoForca.style.width = "100%";
        progressoForca.style.backgroundColor = "#22c55e";
        textoForca.innerText = "Força: Forte ✨";
    }
});

formLogin.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = inEmail.value.trim();
    const senha = inSenha.value;

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const erroEmailText = document.getElementById('erro-email');

    if (!emailValido) {
        erroEmailText.classList.remove('oculto');
        return;
    } else {
        erroEmailText.classList.add('oculto');
    }

    if (email === USUARIO_CORRETO && senha === SENHA_CORRETA) {
        sessionStorage.setItem('logado', 'true');
        controlarExibicaoTelas();
    } else {
        alert("Credenciais incorretas.");
    }
});

document.getElementById('btn-logout').addEventListener('click', () => {
    sessionStorage.removeItem('logado');
    controlarExibicaoTelas();
    formLogin.reset();
    barraForca.classList.add('oculto');
    textoForca.classList.add('oculto');
});

function controlarExibicaoTelas() {
    const estaLogado = sessionStorage.getItem('logado') === 'true';

    if (estaLogado) {
        telaLogin.classList.add('oculto');
        telaDashboard.classList.remove('oculto');
        document.body.style.background = "#f3f4f6"; // Fundo cinza claro para o painel
    } else {
        telaLogin.classList.remove('oculto');
        telaDashboard.classList.add('oculto');
        document.body.style.background = "linear-gradient(135deg, #0f172a, #1e293b)"; // Restaura gradiente escuro
    }
}

controlarExibicaoTelas();
