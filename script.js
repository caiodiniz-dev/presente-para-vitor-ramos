// script.js
document.addEventListener('DOMContentLoaded', function () {
    // Animação suave ao rolar a página
    const sections = document.querySelectorAll('.tribute-section, .photo-card, .timeline-item');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Aplica animação de fade-in e subida suave
    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Efeito de brilho sutil no coração do rodapé
    const heart = document.querySelector('.heart');
    setInterval(() => {
        heart.style.opacity = '0.7';
        setTimeout(() => {
            heart.style.opacity = '1';
        }, 500);
    }, 3000);

    // Mensagem no console para o pai (opcional)
    console.log("Este site é um pequeno tributo ao homem mais importante da minha vida. Te amo, pai.");
});