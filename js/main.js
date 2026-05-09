// ============================================
// JAVASCRIPT MÍNIMO Y FUNCIONAL
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // MENÚ MÓVIL
    // ============================================
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevenir scroll
        });
    }
    
    if (menuClose && mobileMenu) {
        menuClose.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // ============================================
    // NAVBAR STICKY CON CAMBIO DE ESTILO
    // ============================================
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.style.backgroundColor = 'rgba(0, 0, 0, 0)';
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0)';
            } else {
                navbar.style.backgroundColor = 'rgba(255, 255, 255, 0)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
    
    // ============================================
    // ACTIVAR ENLACE ACTIVO EN NAVBAR
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-menu a');
    
    function activateNavLink() {
        const scrollY = window.scrollY + 100;
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', activateNavLink);
    
    // ============================================
    // ANIMACIÓN SUAVE AL HACER SCROLL (OPCIONAL)
    // ============================================
    const cards = document.querySelectorAll('.card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(function(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // ============================================
    // CONSOLE LOG INFORMATIVO (Eliminar en producción)
    // ============================================
    console.log('%c📦 Plantilla Biblioteca Empresarial cargada correctamente', 'color: #FB4D30; font-size: 14px; font-weight: bold;');
    console.log('%c💡 Para personalizar: Edita las variables CSS en :root dentro de styles.css', 'color: #666; font-size: 12px;');
    
});