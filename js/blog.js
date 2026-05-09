document.addEventListener('DOMContentLoaded', function() {
    const blogBtn = document.getElementById('view-all-btn');
    const hiddenArticles = document.querySelectorAll('.card-blog.card-hidden');
    const btnContainer = document.getElementById('view-all-container');

    if (blogBtn) {
        blogBtn.addEventListener('click', function() {
            hiddenArticles.forEach(article => {
                // Quitamos la clase que lo oculta
                article.classList.remove('card-hidden');
                // Añadimos la animación de entrada
                article.classList.add('fade-in-card');
            });

            // Ocultamos el botón ya que no hay más contenido para mostrar
            if (btnContainer) {
                btnContainer.style.display = 'none';
            }
        });
    }
});