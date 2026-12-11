// public/js/app.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formSuscripcion');
    const feedback = document.getElementById('formFeedback');
    const btnSubmit = document.getElementById('btnSubmit');

    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            btnSubmit.disabled = true;
            btnSubmit.textContent = 'Procesando alta en LONGEVA 5...';
            feedback.className = 'feedback-msg';

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            data.es_vip = formData.has('es_vip');

            // Detección automática de Anillo Logístico según Código Postal
            const prefijoCP = data.cp.substring(0, 2);
            data.tipo_entrega = (prefijoCP === '28' || prefijoCP === '45') 
                ? 'Anillo 1: Flota Eléctrica Madrid / A-5' 
                : 'Anillo 2: Frío Urgente 24h Nacional';

            try {
                const response = await fetch('/api/suscribir', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (result.success) {
                    feedback.classList.add('feedback-success');
                    feedback.innerHTML = `
                        ✅ <strong>¡Bienvenido/a a LONGEVA 5, ${data.nombre}!</strong><br>
                        Tu suscripción #${result.id_suscriptor} está activa (1ª semana por 89 € + Vaso Térmico).<br>
                        Logística asignada: <em>${data.tipo_entrega}</em>.
                    `;
                    form.reset();
                } else {
                    feedback.classList.add('feedback-error');
                    feedback.textContent = `❌ ${result.error}`;
                }
            } catch (error) {
                feedback.classList.add('feedback-error');
                feedback.textContent = '❌ Error de conexión con el servidor. Inténtalo de nuevo en unos minutos.';
            } finally {
                btnSubmit.disabled = false;
                btnSubmit.textContent = 'Activar Suscripción Semanal — 89 € (1ª Semana)';
            }
        });
    }
});
