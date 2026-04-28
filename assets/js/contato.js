document.addEventListener("DOMContentLoaded", () => {
    
    // --- função de Notificação ---
    function showToast(message, type = 'success') {
        let container = document.getElementById('notification-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notification-container';
            document.body.appendChild(container);
        }

        // Cria o elemento da notificação
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        // Ícone baseado no erro/sucesso
        const iconClass = type === 'success' ? 'ph-check-circle' : 'ph-warning-circle';
        
        toast.innerHTML = `
            <i class="ph ${iconClass}"></i>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        // Remove automaticamente após 4 segundos
        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.5s forwards';
            setTimeout(() => {
                toast.remove();
            }, 500); // Espera a animação terminar
        }, 4000);
    }

    // Bloqueio de números no Nome
    const nameInput = document.getElementById("nome");
    if (nameInput) {
        nameInput.addEventListener("input", () => {
            nameInput.value = nameInput.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s']/g, "");
        });
    }

    // Máscara Inteligente para Telefone
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            let v = e.target.value.replace(/\D/g, "");
            if (v.length > 11) v = v.substring(0, 11);
            v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
            v = v.replace(/(\d)(\d{4})$/, "$1-$2");
            e.target.value = v;
        });
    }

    // Limite de caracteres no Assunto
    const subjectInput = document.getElementById("subject");
    if (subjectInput) {
        subjectInput.addEventListener("input", (e) => {
            const maxLength = 100; 
            if (e.target.value.length > maxLength) {
                e.target.value = e.target.value.slice(0, maxLength);
            }
        });
    }

    // --- ENVIO DO FORMULÁRIO ---
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Validação LGPD
            const consent = document.getElementById("consent");
            if (consent && !consent.checked) {
                showToast("Por favor, aceite a Política de Privacidade.", "error");
                return;
            }

            // Validação reCAPTCHA
            const recaptchaResponse = grecaptcha.getResponse();
            if (recaptchaResponse === "") {
                showToast("Por favor, confirme que você não é um robô.", "error");
                return;
            }

            // Preparação para Envio
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = "Enviando...";
            submitBtn.disabled = true;
            submitBtn.style.cursor = "wait";

            const formData = {
                nome: document.getElementById('nome').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value,
                "g-recaptcha-response": recaptchaResponse
            };

            try {
                const response = await fetch('/api/mail', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    showToast("Mensagem enviada com sucesso!", "success");
                    form.reset();
                    grecaptcha.reset();
                } else {
                    showToast("Erro: " + (result.error || "Tente novamente."), "error");
                }

            } catch (error) {
                console.error("Erro:", error);
                showToast("Erro de conexão com o servidor.", "error");
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                submitBtn.style.cursor = "pointer";
            }
        });
    }
});