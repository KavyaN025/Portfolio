const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.nav-dot');
        const container = document.getElementById('container');
        const scrollTopBtn = document.querySelector('.scroll-top');
        const navMenu = document.getElementById('navMenu');
        const hamburger = document.querySelector('.hamburger');

        function toggleMenu() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        }

        function closeMenu() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }

        function toggleTheme() {
            const isDark = document.body.hasAttribute('data-theme');
            if (isDark) {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        }

        window.addEventListener('DOMContentLoaded', () => {
            const theme = localStorage.getItem('theme');
            if (theme === 'dark') {
                document.body.setAttribute('data-theme', 'dark');
            }
            
            slides[0].classList.add('visible');
        });

        function scrollToSlide(index) {
            slides[index].scrollIntoView({ behavior: 'smooth' });
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(slides).indexOf(entry.target);
                    dots.forEach((dot, i) => {
                        dot.classList.toggle('active', i === index);
                    });
                    
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.3 });

        slides.forEach(slide => observer.observe(slide));

        container.addEventListener('scroll', () => {
            if (container.scrollTop > window.innerHeight / 2) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        function openProjectModal(projectId) {
            document.getElementById('modal-' + projectId).classList.add('active');
            document.body.style.overflow = 'hidden';
            closeMenu();
        }

        function closeProjectModal(projectId) {
            document.getElementById('modal-' + projectId).classList.remove('active');
            document.body.style.overflow = '';
        }

        document.querySelectorAll('.project-modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.project-modal').forEach(modal => {
                    modal.classList.remove('active');
                });
                document.body.style.overflow = '';
                closeMenu();
            }
        });