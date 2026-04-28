document.addEventListener('DOMContentLoaded', () => {
    
    // Seleciona todos os elementos com a classe .scroll-reveal
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona a classe .active para disparar o CSS
                entry.target.classList.add('active');
                // Para a observação só depois de concluir a animação
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
});