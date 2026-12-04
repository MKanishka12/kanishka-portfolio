
// 1. Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// 2. Scroll reveal animation
const revealElements = document.querySelectorAll(
    '.section, .skill-card, .project-card, .achievement-card'
);

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 3. Dynamic footer year
const footer = document.querySelector('footer');

if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace('2026', year);
}

console.log('Kanishka Portfolio Loaded Successfully!');
