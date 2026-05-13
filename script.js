// Load header and footer dynamically
document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    loadFooter();
    setActiveNav();
    setupFormHandler();
    animateProgressBars();
});

function loadHeader() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = `
            <header class="main-header">
                <div class="header-container">
                    <div class="logo">
                        <i class="fas fa-terminal"></i> Mateen<span class="gradient-text">Ahmad</span>
                    </div>
                    <nav>
                        <ul class="nav-menu">
                            <li><a href="index.html"><i class="fas fa-home"></i> Home</a></li>
                            <li><a href="about.html"><i class="fas fa-user"></i> About</a></li>
                            <li><a href="skills.html"><i class="fas fa-code"></i> Skills</a></li>
                            <li><a href="projects.html"><i class="fas fa-project-diagram"></i> Projects</a></li>
                            <li><a href="contact.html"><i class="fas fa-envelope"></i> Contact</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
        `;
    }
}

function loadFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = `
            <footer class="main-footer">
                <div class="footer-container">
                    <div class="footer-social">
                        <a href="https://github.com/mailtemporary242-hash" target="_blank"><i class="fab fa-github"></i></a>
                        <a href="https://www.instagram.com/nyctophile.auto/" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="mailto:mailtemporary242@gmail.com"><i class="fas fa-envelope"></i></a>
                         <a href="https://wa.me/923116595026" target="_blank"><i class="fab fa-whatsapp"></i></a>
                    </div>
                    <p>&copy; 2025 Mateen Ahmad. Built with <i class="fas fa-heart" style="color: #00d2ff;"></i> using modern tech stack</p>
                    <p style="font-size: 0.8rem; margin-top: 0.5rem;">Full Stack Developer | Problem Solver | Tech Enthusiast</p>
                </div>
            </footer>
        `;
    }
}
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else if (currentPage === 'index.html' && linkPage === 'index.html') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function setupFormHandler() {
    const form = document.getElementById('contactForm');
    const msgDiv = document.getElementById('formMsg');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = form.querySelector('input[placeholder="Your Name"]')?.value;
            const email = form.querySelector('input[placeholder="Email Address"]')?.value;
            
            if (!name || !email) {
                showMessage('Please fill in all required fields', 'error');
                return;
            }
            
            showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
        });
    }
}

function showMessage(msg, type) {
    const msgDiv = document.getElementById('formMsg');
    if (msgDiv) {
        msgDiv.textContent = msg;
        msgDiv.style.color = type === 'success' ? '#00d2ff' : '#ff6b6b';
        setTimeout(() => {
            msgDiv.textContent = '';
        }, 3000);
    }
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// Smooth page transitions
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href') && !e.target.getAttribute('href').startsWith('#')) {
        const href = e.target.getAttribute('href');
        if (href && !href.includes('://')) {
            e.preventDefault();
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location.href = href;
            }, 200);
        }
    }
});

// Fade in on load
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.2s ease';
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});