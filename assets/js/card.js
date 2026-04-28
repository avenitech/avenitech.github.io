document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.service-card, .choose-card, .service-detail-card, .contact-card');
    
    cards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function() {
            openCardModal(this);
        });
    });
});

function openCardModal(cardElement) {
    const modal = document.getElementById("cardModal");
    const modalInner = document.getElementById("modalInner");

    if (!modal || !modalInner) {
        console.warn("Elementos do modal não encontrados.");
        return;
    }

    modalInner.innerHTML = cardElement.innerHTML;
    modal.classList.add('active');

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden'; 

    modal.setAttribute('tabindex', '-1');
    modal.focus();
}

window.closeCardModal = function() {
    const modal = document.getElementById("cardModal");
    if (!modal) return;

    modal.classList.remove('active');
    
    document.body.style.overflow = ''; 
    document.documentElement.style.overflow = '';

    setTimeout(() => {
        const modalInner = document.getElementById("modalInner");
        if (modalInner) modalInner.innerHTML = '';
    }, 300);
}

document.addEventListener('click', (e) => {
    const modal = document.getElementById("cardModal");
    if (!modal) return;
    if (!modal.classList.contains('active')) return;

    if (e.target === modal) {
        closeCardModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById("cardModal");
        if (modal && modal.classList.contains('active')) {
            closeCardModal();
        }
    }
});