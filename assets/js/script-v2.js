document.addEventListener('DOMContentLoaded', () => {
    console.log("AveniTech Frontend carregado com sucesso!");

    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            console.log(`Botão clicado: ${e.target.innerText}`);
        });
    });
});

// Função para animar elementos ao rolar a página
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleciona todos os elementos que devem ser animados com o reveal
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15 
    });

    revealElements.forEach(el => revealObserver.observe(el));
});

/* --- Função do Menu Hamburger --- */
function toggleMenu() {
    const nav = document.getElementById('navMenu');
    const icon = document.getElementById('menuIcon');
    
    // Adiciona/Remove a classe .active no Menu
    if (nav) nav.classList.toggle('active');
    
    // Adiciona/Remove a classe .active no Ícone (para girar e virar X)
    if (icon) icon.classList.toggle('active');
}

// Fecha o menu ao clicar nos links
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.nav-links a');
    const nav = document.getElementById('navMenu');
    const icon = document.getElementById('menuIcon');

    if (links.length > 0) {
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (nav) nav.classList.remove('active');
                if (icon) icon.classList.remove('active');
            });
        });
    }
});