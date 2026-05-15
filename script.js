// Shared JavaScript for Eksperika

document.addEventListener('DOMContentLoaded', () => {
    console.log('Eksperika Platform Ready');
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Helper function for animations (if needed)
function fadeIn(element) {
    element.style.opacity = 0;
    element.style.display = 'block';
    (function fade() {
        var val = parseFloat(element.style.opacity);
        if (!((val += .1) > 1)) {
            element.style.opacity = val;
            requestAnimationFrame(fade);
        }
    })();
}
