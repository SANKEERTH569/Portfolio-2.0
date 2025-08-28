// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Terminal typing animation
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize terminal animations on page load
window.addEventListener('load', () => {
    // Animate command typing
    const commands = document.querySelectorAll('.command');
    commands.forEach((cmd, index) => {
        setTimeout(() => {
            const text = cmd.textContent;
            typeWriter(cmd, text, 100);
        }, index * 2000);
    });
    
    // Animate skill bars
    setTimeout(() => {
        animateSkillBars();
        animateTerminalSkillBars();
    }, 1000);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Animate skill bars when skills section comes into view
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Animate skill bars
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
        setTimeout(() => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
            // Animate percentage
            const percent = bar.querySelector('.skill-percent');
            if (percent) {
                let current = 0;
                const target = parseInt(width);
                const step = () => {
                    if (current < target) {
                        current++;
                        percent.textContent = current + '%';
                        requestAnimationFrame(step);
                    } else {
                        percent.textContent = target + '%';
                    }
                };
                step();
            }
        }, index * 200);
    });
}

// Animate terminal skill bars
function animateTerminalSkillBars() {
    const bars = document.querySelectorAll('.skills-terminal-bar-inner');
    bars.forEach((bar, index) => {
        setTimeout(() => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
            // Animate percentage
            const percent = bar.querySelector('.percent');
            if (percent) {
                let current = 0;
                const target = parseInt(width);
                const step = () => {
                    if (current < target) {
                        current++;
                        percent.textContent = current + '%';
                        requestAnimationFrame(step);
                    } else {
                        percent.textContent = target + '%';
                    }
                };
                step();
            }
        }, index * 120);
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.matrix-bg');
    const speed = scrolled * 0.5;
    
    if (parallax) {
        parallax.style.transform = `translateY(${speed}px)`;
    }
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (scrolled > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

// Project card hover effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotateX(5deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0)';
    });
});

// Matrix rain effect (simplified)
function createMatrixRain() {
    const matrixBg = document.querySelector('.matrix-bg');
    if (!matrixBg) return;
    
    // Create falling characters
    for (let i = 0; i < 50; i++) {
        const char = document.createElement('div');
        char.textContent = String.fromCharCode(0x30A0 + Math.random() * 96);
        char.style.position = 'absolute';
        char.style.color = 'rgba(0, 255, 65, 0.3)';
        char.style.fontSize = Math.random() * 16 + 10 + 'px';
        char.style.left = Math.random() * 100 + '%';
        char.style.top = '-20px';
        char.style.fontFamily = 'JetBrains Mono, monospace';
        char.style.pointerEvents = 'none';
        char.style.animation = `matrixFall ${Math.random() * 10 + 5}s linear infinite`;
        char.style.animationDelay = Math.random() * 5 + 's';
        
        matrixBg.appendChild(char);
    }
}

// Add matrix fall animation
const style = document.createElement('style');
style.textContent = `
    @keyframes matrixFall {
        to {
            transform: translateY(100vh);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize matrix rain
createMatrixRain();

// Form submission
document.querySelector('.terminal-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="btn-text">Sending...</span>';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.innerHTML = '<span class="btn-text">Message Sent!</span> <span class="btn-arrow">✓</span>';
        submitBtn.style.background = 'linear-gradient(45deg, #00FF41, #00D9FF)';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = 'linear-gradient(45deg, var(--electric-blue), var(--neon-purple))';
            this.reset();
        }, 2000);
    }, 1500);
});

// Add glitch effect to title on hover
document.querySelector('.glitch-text').addEventListener('mouseenter', function() {
    this.style.animation = 'glitch 0.3s infinite';
});

document.querySelector('.glitch-text').addEventListener('mouseleave', function() {
    this.style.animation = 'glitch 2s infinite';
});

// Particle system for hero section
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = ['#00D9FF', '#8A2BE2', '#00FF41'][Math.floor(Math.random() * 3)];
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.animation = `float ${Math.random() * 20 + 10}s ease-in-out infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.pointerEvents = 'none';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        hero.appendChild(particle);
    }
}

// Add float animation
const floatStyle = document.createElement('style');
floatStyle.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) translateX(0px);
        }
        25% {
            transform: translateY(-20px) translateX(10px);
        }
        50% {
            transform: translateY(-10px) translateX(-10px);
        }
        75% {
            transform: translateY(-30px) translateX(5px);
        }
    }
`;
document.head.appendChild(floatStyle);

// Initialize particles
createParticles();

// Add scan line effect
function createScanLine() {
    const scanLine = document.createElement('div');
    scanLine.style.position = 'fixed';
    scanLine.style.top = '0';
    scanLine.style.left = '0';
    scanLine.style.width = '100%';
    scanLine.style.height = '2px';
    scanLine.style.background = 'linear-gradient(90deg, transparent, #00D9FF, transparent)';
    scanLine.style.animation = 'scanLine 8s linear infinite';
    scanLine.style.pointerEvents = 'none';
    scanLine.style.zIndex = '9999';
    scanLine.style.opacity = '0.3';
    
    document.body.appendChild(scanLine);
}

// Add scan line animation
const scanStyle = document.createElement('style');
scanStyle.textContent = `
    @keyframes scanLine {
        0% {
            top: 0;
            opacity: 0;
        }
        10% {
            opacity: 0.3;
        }
        90% {
            opacity: 0.3;
        }
        100% {
            top: 100vh;
            opacity: 0;
        }
    }
`;
document.head.appendChild(scanStyle);

// Initialize scan line
createScanLine();

// Add loading screen
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.style.position = 'fixed';
    loader.style.top = '0';
    loader.style.left = '0';
    loader.style.width = '100%';
    loader.style.height = '100%';
    loader.style.background = '#0A0A0A';
    loader.style.display = 'flex';
    loader.style.alignItems = 'center';
    loader.style.justifyContent = 'center';
    loader.style.zIndex = '10000';
    loader.style.fontFamily = 'JetBrains Mono, monospace';
    loader.style.color = '#00D9FF';
    loader.style.fontSize = '1.5rem';
    loader.innerHTML = `
        <div style="text-align: center;">
            <div style="margin-bottom: 20px;">$ initializing portfolio...</div>
            <div style="width: 300px; height: 2px; background: #2A2A2A; border-radius: 1px;">
                <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #00D9FF, #8A2BE2); border-radius: 1px; animation: loadBar 3s ease-in-out forwards;"></div>
            </div>
        </div>
    `;
    
    const loadBarStyle = document.createElement('style');
    loadBarStyle.textContent = `
        @keyframes loadBar {
            to { width: 100%; }
        }
    `;
    document.head.appendChild(loadBarStyle);
    
    document.body.appendChild(loader);
    
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            loader.remove();
        }, 500);
    }, 3500);
});

// Add cursor trail effect
let mouseX = 0;
let mouseY = 0;
const trail = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function createTrailParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = '#00D9FF';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9998';
    particle.style.left = mouseX + 'px';
    particle.style.top = mouseY + 'px';
    particle.style.boxShadow = '0 0 10px #00D9FF';
    particle.style.transition = 'all 0.5s ease';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.style.opacity = '0';
        particle.style.transform = 'scale(0)';
        setTimeout(() => {
            particle.remove();
        }, 500);
    }, 100);
}

// Create trail particles periodically
setInterval(() => {
    if (mouseX > 0 && mouseY > 0) {
        createTrailParticle();
    }
}, 50);

// Terminal command history
const terminalCommands = [
    'ls -la',
    'cat about.txt',
    'npm start',
    'git status',
    'python main.py',
    'node server.js'
];

// Add random terminal activity
function addTerminalActivity() {
    const terminalBody = document.querySelector('.terminal-body');
    if (!terminalBody) return;
    
    const randomCommand = terminalCommands[Math.floor(Math.random() * terminalCommands.length)];
    const newLine = document.createElement('div');
    newLine.className = 'terminal-line';
    newLine.innerHTML = `
        <span class="prompt">$</span>
        <span class="command">${randomCommand}</span>
    `;
    
    terminalBody.appendChild(newLine);
    
    // Keep only last 10 lines
    const lines = terminalBody.querySelectorAll('.terminal-line');
    if (lines.length > 10) {
        lines[0].remove();
    }
}

// Add terminal activity every 10 seconds
setInterval(addTerminalActivity, 10000);

// Add 3D tilt effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
});

// Add typewriter effect to section titles
function typewriterEffect(element, text, speed = 100) {
    element.innerHTML = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typewriter for visible section titles
const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('typed')) {
            const text = entry.target.textContent;
            typewriterEffect(entry.target, text, 50);
            entry.target.classList.add('typed');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.section-title').forEach(title => {
    titleObserver.observe(title);
});

// Animate skills explorer entrance
window.addEventListener('DOMContentLoaded', () => {
    // Animate folders and files with staggered delays
    const folders = document.querySelectorAll('.skills-folder');
    const allFiles = document.querySelectorAll('.skills-files');
    folders.forEach((folder, i) => {
        folder.style.animationDelay = `${0.1 + i * 0.2}s`;
    });
    allFiles.forEach((filesBlock, i) => {
        const files = filesBlock.querySelectorAll('.skills-file');
        files.forEach((file, j) => {
            file.style.animationDelay = `${0.2 + j * 0.1 + i * 0.2}s`;
        });
    });

    // Folder open/close interaction
    folders.forEach(folder => {
        folder.addEventListener('click', () => {
            folder.classList.toggle('open');
            const files = folder.nextElementSibling;
            if (files && files.classList.contains('skills-files')) {
                files.style.display = folder.classList.contains('open') ? 'flex' : 'none';
            }
        });
    });
});

console.log(`
╔═══════════════════════════════════════════════════════════════════════════════╗
║                                                                               ║
║    ██████╗  █████╗ ██╗      █████╗ ██████╗ ██╗  ██╗ █████╗ ██████╗ ██████╗   ║
║    ██╔══██╗██╔══██╗██║     ██╔══██╗██╔══██╗██║  ██║██╔══██╗██╔══██╗██╔══██╗  ║
║    ██████╔╝███████║██║     ███████║██████╔╝███████║███████║██║  ██║██████╔╝  ║
║    ██╔══██╗██╔══██║██║     ██╔══██║██╔══██╗██╔══██║██╔══██║██║  ██║██╔══██╗  ║
║    ██████╔╝██║  ██║███████╗██║  ██║██████╔╝██║  ██║██║  ██║██████╔╝██║  ██║  ║
║    ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝  ║
║                                                                               ║
║                    SANKEERTH - IoT DEVELOPER PORTFOLIO                       ║
║                                                                               ║
║                         Welcome to the Matrix!                               ║
║                                                                               ║
╚═══════════════════════════════════════════════════════════════════════════════╝
`);