// MENU TOGGLE
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// CLOSE MENU ON CLICK
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

// SMOOTH SCROLL + ACTIVE LINK
const links = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });

        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});
