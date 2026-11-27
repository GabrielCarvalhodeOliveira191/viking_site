const botaoMenu = document.getElementById('botao-menu');
const nav = document.getElementById('nav');

function fecharMenu() {
    nav.classList.remove('aberto'); 
    botaoMenu.classList.remove('ativo');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('arial-label', 'Abrir menu');
}

botaoMenu.addEventListener('click', function() {

    const aberto = nav.classList.toggle('aberto');

    botaoMenu.classList.toggle('ativo', aberto);

    botaoMenu.setAttribute('aria-expanded', aberto);

    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});

nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', fecharMenu);

});

document.addEventListener('keydown', function (evento) {

    if (evento.key === 'Escape') {
        fecharMenu();
    }
});

document.addEventListener('click', function(evento) {
    if (!nav.contains(evento.target) &&
        !botaoMenu.contains(evento.target)) {
            fecharMenu();
        }
});