// ============================================
// JAVASCRIPT ESPECÍFICO DE LA PÁGINA DE CURSOS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // BOTÓN "VER TODOS LOS PROGRAMAS"
    // ============================================
    const viewAllBtn = document.getElementById('view-all-btn');
    const hiddenCards = document.querySelectorAll('.card-hidden');
    const viewAllContainer = document.getElementById('view-all-container');
    
    if (viewAllBtn && hiddenCards.length > 0) {
        
        let isExpanded = false;
        
        viewAllBtn.addEventListener('click', function() {
            isExpanded = !isExpanded;
            
            hiddenCards.forEach(function(card, index) {
                if (isExpanded) {
                    // Mostrar con animación escalonada
                    setTimeout(function() {
                        card.classList.add('visible');
                    }, index * 100); // 100ms de retraso entre cada tarjeta
                } else {
                    card.classList.remove('visible');
                }
            });
            
            // Cambiar texto del botón
            const btnText = this.querySelector('span');
            const btnIcon = this.querySelector('i');
            
            if (isExpanded) {
                btnText.textContent = 'Ver Menos Programas';
                btnIcon.className = 'fas fa-chevron-up';
            } else {
                btnText.textContent = 'Ver Todos los Programas';
                btnIcon.className = 'fas fa-chevron-down';
                
                // Scroll suave hacia arriba
                document.getElementById('todos-los-programas').scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // ============================================
    // FORMULARIO CTA
    // ============================================
    const ctaForm = document.getElementById('cta-form');
    
    if (ctaForm) {
        ctaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí normalmente enviarías los datos a tu servicio de email
            // Por ahora, mostramos un mensaje de éxito
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<span>¡Enviado!</span> <i class="fas fa-check"></i>';
            submitBtn.style.backgroundColor = '#10B981'; // Verde de éxito
            submitBtn.style.borderColor = '#10B981';
            submitBtn.disabled = true;
            
            // Resetear después de 3 segundos
            setTimeout(function() {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.borderColor = '';
                submitBtn.disabled = false;
                ctaForm.reset();
            }, 3000);
        });
    }
    
    // ============================================
    // CONSOLE LOG
    // ============================================
    console.log('%c🎓 Página de Cursos cargada correctamente', 'color: #FB4D30; font-size: 14px; font-weight: bold;');
    
});