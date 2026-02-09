/**
 * AI/ML Portfolio Interactive Script
 * Handles animations, modal logic, and canvas effects.
 */

/**
 * Modal Logic
 */
const modal = {
    el: document.getElementById('project-modal'),
    backdrop: document.getElementById('modal-backdrop'),
    closeBtn: document.getElementById('modal-close'),
    panel: document.getElementById('modal-panel'),

    // Content Elements
    title: document.getElementById('modal-title'),
    challenges: document.getElementById('modal-challenges'),
    solutions: document.getElementById('modal-solutions'),
    stack: document.getElementById('modal-stack'),
    metrics: document.getElementById('modal-metrics'),

    // Data for Aarthy S Portfolio
    data: {
        'litter-detection': {
            title: 'AI Litter Detection System',
            challenges: 'Developing a model capable of distinguishing between various types of debris in complex, changing environments (e.g., tourist spots) with varied lighting. Ensuring real-time performance for potential drone deployment.',
            solutions: 'Utilized YOLOv5 for its balance of speed and accuracy. Curated a custom dataset and applied rigorous data augmentation. Integrated with OpenCV for post-processing and fine enforcement logic.',
            stack: ['Python', 'YOLOv5', 'OpenCV', 'Deep Learning'],
            metrics: [
                { label: 'Detection Accuracy', value: '94%' },
                { label: 'Inference Speed', value: '30 FPS' },
                { label: 'Application', value: 'Smart City' }
            ]
        },
        'flight-data': {
            title: 'Aircraft Flight Data Debriefing System',
            challenges: 'Detecting subtle anomalies in high-frequency multivariate flight data. Visualizing complex telemetry in real-time for immediate debriefing.',
            solutions: 'Implemented an LSTM (Long Short-Term Memory) network to model temporal dependencies in flight parameters. Built a responsive dashboard using React and Flask to visualize anomalies instantly.',
            stack: ['LSTM', 'Python', 'React', 'Flask'],
            metrics: [
                { label: 'Anomaly Detection', value: 'Real-time' },
                { label: 'Data Points', value: '1M+' },
                { label: 'Focus', value: 'Aerospace' }
            ]
        },
        'heart-chatbot': {
            title: 'HealthyHeart – GenAI Chatbot',
            challenges: 'Ensuring accurate and safe medical advice generation while maintaining a conversational tone. Handling hallucinations common in LLMs.',
            solutions: 'Leveraged LangChain to orchestrate LLM workflows. Implemented prompt engineering techniques to ground responses in verified medical contexts. Developed during GUVI GenAI program.',
            stack: ['LangChain', 'LLMs', 'Python', 'GenAI'],
            metrics: [
                { label: 'Response Time', value: '< 2s' },
                { label: 'User Rating', value: '4.8/5' },
                { label: 'Tech', value: 'Generative AI' }
            ]
        }
    },

    open(id) {
        const project = this.data[id];
        if (!project) return; // Fallback or generic content could go here

        // Populate Data
        this.title.textContent = project.title;
        this.challenges.textContent = project.challenges;
        this.solutions.textContent = project.solutions;

        // Populate Stack
        this.stack.innerHTML = project.stack.map(tech =>
            `<span class="tech-badge-sm">${tech}</span>`
        ).join('');

        // Populate Metrics
        this.metrics.innerHTML = project.metrics.map(metric =>
            `<li class="flex justify-between items-center text-sm">
                <span class="text-slate-400">${metric.label}</span>
                <span class="text-accent font-mono font-bold">${metric.value}</span>
            </li>`
        ).join('');

        // Show Modal
        this.el.classList.remove('hidden');
        // Small timeout to allow display:block to apply before opacity transition
        setTimeout(() => {
            this.el.classList.remove('opacity-0');
            this.panel.classList.remove('scale-95');
            this.panel.classList.add('scale-100');
        }, 10);

        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    },

    close() {
        this.el.classList.add('opacity-0');
        this.panel.classList.remove('scale-100');
        this.panel.classList.add('scale-95');

        setTimeout(() => {
            this.el.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300);
    },

    init() {
        // Event Listeners for Open
        // Note: You need to add data-project="id" to your buttons in HTML
        document.querySelectorAll('[data-project]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = btn.dataset.project;
                this.open(id);
            });
        });

        // Event Listeners for Close
        this.closeBtn.addEventListener('click', () => this.close());
        this.backdrop.addEventListener('click', () => this.close());

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.el.classList.contains('hidden')) {
                this.close();
            }
        });
    }
};

/**
 * Active Navigation Highlight
 */
function initActiveNav() {
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-white');
            link.classList.add('text-slate-400');
            if (link.getAttribute('href').includes(current)) {
                link.classList.remove('text-slate-400');
                link.classList.add('text-white');
            }
        });
    });
}

/**
 * Mobile Menu Logic
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-menu-close');
    const menu = document.getElementById('mobile-menu');
    const links = document.querySelectorAll('.mobile-nav-link');

    if (!menuBtn || !menu) return;

    function openMenu() {
        menu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        menu.classList.add('translate-x-full');
        document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);

    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initHeroCanvas();
    initSmoothScroll();
    initScrollAnimations();
    initActiveNav();
    modal.init();
    initMobileMenu(); // Initialize Mobile Menu
});

/**
 * Hero Section Neural Network Animation
 * Enhanced with mouse interaction and smoother visual effects.
 */
function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    // Configuration
    const particleCount = window.innerWidth < 768 ? 40 : 80; // Responsive count
    const connectionDistance = 150;
    const mouseDistance = 200;

    let mouse = { x: null, y: null };

    window.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.baseX = this.x;
            this.baseY = this.y;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 1;
            this.density = (Math.random() * 30) + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off edges
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            // Mouse interaction
            if (mouse.x != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseDistance) {
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;
                    const force = (mouseDistance - distance) / mouseDistance;
                    const directionX = forceDirectionX * force * this.density;
                    const directionY = forceDirectionY * force * this.density;

                    this.x -= directionX;
                    this.y -= directionY;
                }
            }
        }

        draw() {
            ctx.fillStyle = 'rgba(0, 255, 157, 0.5)'; // Neon Green Accent
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        resize();
        init();
    });

    init();
    animate();
}

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Observer for fade-in animations
 * (Simple implementation - can be enhanced with IntersectionObserver on specific elements)
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.classList.remove('opacity-0');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select elements to animate
    document.querySelectorAll('.animate-on-scroll').forEach(section => {
        section.classList.add('opacity-0'); // Initial state
        observer.observe(section);
    });
}

/**
 * Active Navigation Highlight
 */
function initActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-accent', 'font-bold');
            link.classList.add('text-slate-400');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-accent', 'font-bold');
                link.classList.remove('text-slate-400');
            }
        });
    });
}
