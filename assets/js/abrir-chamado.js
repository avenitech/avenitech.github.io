document.addEventListener("DOMContentLoaded", () => {
    
    // --- Função de Notificação ---
    function showToast(message, type = 'success') {
        let container = document.getElementById('notification-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notification-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const iconClass = type === 'success' ? 'ph-check-circle' : 'ph-warning-circle';
        
        toast.innerHTML = `<i class="ph ${iconClass}"></i><span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.5s forwards';
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    }

    // --- Bloqueia Numeros no campo de nome ---
    const nomeInput = document.getElementById("nome");
    if (nomeInput) {
        nomeInput.addEventListener("input", () => {
            nomeInput.value = nomeInput.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s']/g, "");
        });
    }

    // Faz o mesmo com o campo empresa
    const empresaInput = document.getElementById("empresa");
    if (empresaInput) {
        empresaInput.addEventListener("input", () => {
            empresaInput.value = empresaInput.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, "");
        });
    }

    // Máscara de formatação do Telefone
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            let v = e.target.value.replace(/\D/g, "");
            if (v.length > 11) v = v.substring(0, 11);
            if (v.length > 10) v = v.replace(/^(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
            else if (v.length > 5) v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
            else if (v.length > 2) v = v.replace(/^(\d{2})/, "($1) ");
            else v = v.replace(/^(\d*)/, "($1");
            e.target.value = v;
        });
    }

    const assuntoInput = document.getElementById("assunto");
    if (assuntoInput) {
        assuntoInput.addEventListener("input", (e) => {
            if (e.target.value.length > 100) e.target.value = e.target.value.slice(0, 100);
        });
    }

    // --- Lógica de Upload de Arquivo ---
    const fileInput = document.getElementById('anexo');
    const fileLabel = document.querySelector('.file-upload-label');
    const fileInfo = document.getElementById('file-info');
    const fileNameSpan = document.getElementById('file-name');
    const removeFileBtn = document.getElementById('remove-file');

    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            
            if (file) {
                // Validação de Tamanho (5MB)
                if (file.size > 5 * 1024 * 1024) {
                    showToast("O arquivo excede o limite de 5MB.", "error");
                    this.value = "";
                    return;
                }

                // Validação de Extensão
                const allowedExtensions = ['png', 'jpg', 'jpeg', 'pdf', 'xlsx', 'docx', 'txt'];
                const fileExt = file.name.split('.').pop().toLowerCase();
                
                if (!allowedExtensions.includes(fileExt)) {
                    showToast("Formato de arquivo não permitido.", "error");
                    this.value = "";
                    return;
                }

                fileNameSpan.textContent = file.name;
                fileLabel.style.display = 'none';
                fileInfo.style.display = 'flex';
            }
        });

        if (removeFileBtn) {
            removeFileBtn.addEventListener('click', function() {
                fileInput.value = "";
                fileLabel.style.display = 'flex';
                fileInfo.style.display = 'none';
            });
        }
    }

    // --- Envio do Chamado ---
    const form = document.getElementById("ticketForm");
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Validações Visuais
            const categoria = document.getElementById("categoria");
            if (categoria.value === "") {
                showToast("Por favor, selecione uma categoria.", "error");
                categoria.focus();
                return;
            }

            const consent = document.getElementById("consent");
            if (consent && !consent.checked) {
                showToast("Aceite a Política de Privacidade.", "error");
                return;
            }

            const recaptchaResponse = grecaptcha.getResponse();
            if (recaptchaResponse === "") {
                showToast("Confirme que você não é um robô.", "error");
                return;
            }

            // Envio
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = "Enviando...";
            submitBtn.disabled = true;
            submitBtn.style.cursor = "wait";

            // Monta o FormData
            const formData = new FormData();
            formData.append('nome', document.getElementById('nome').value);
            formData.append('email', document.getElementById('email').value);
            formData.append('phone', document.getElementById('phone').value);
            formData.append('empresa', document.getElementById('empresa').value);
            formData.append('categoria', document.getElementById('categoria').value);
            formData.append('assunto', document.getElementById('assunto').value);
            formData.append('descricao', document.getElementById('descricao').value);
            formData.append('g-recaptcha-response', recaptchaResponse);

            const arquivo = document.getElementById('anexo').files[0];
            if (arquivo) {
                formData.append('anexo', arquivo);
            }

            try {
                const response = await fetch('/api/chamado', {
                    method: 'POST',
                    body: formData 
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    // Exibe a mensagem retornada pelo servidor (com o protocolo)
                    showToast(result.message, "success");
                    form.reset();
                    grecaptcha.reset();
                    categoria.value = "";
                    
                    if (fileInfo) {
                        fileInfo.style.display = 'none';
                        fileLabel.style.display = 'flex';
                    }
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