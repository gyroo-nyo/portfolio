/* ═══════════════════════════════════════════════════════════
   DEEPANSHU — AI/ML Engineer Portfolio
   Premium Interactive JavaScript Engine
   ═══════════════════════════════════════════════════════════ */

import './style.css';

// ── Utility ─────────────────────────────────────────────
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
const mapRange = (value, inMin, inMax, outMin, outMax) =>
  ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;

/**
 * ═══════════════════════════════════════════════════════════
 * CUSTOM CURSOR
 * ═══════════════════════════════════════════════════════════
 */
class CustomCursor {
  constructor() {
    this.cursor = document.getElementById('cursor');
    this.glow = document.getElementById('cursor-glow');
    this.pos = { x: 0, y: 0 };
    this.target = { x: 0, y: 0 };
    this.glowPos = { x: 0, y: 0 };
    this.init();
  }

  init() {
    document.addEventListener('mousemove', (e) => {
      this.target.x = e.clientX;
      this.target.y = e.clientY;
    });

    // Hover detection
    const interactives = document.querySelectorAll('a, button, .project-card, .highlight-item, .social-link');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => this.cursor.classList.add('hovering'));
      el.addEventListener('mouseleave', () => this.cursor.classList.remove('hovering'));
    });

    this.animate();
  }

  animate() {
    this.pos.x = lerp(this.pos.x, this.target.x, 0.15);
    this.pos.y = lerp(this.pos.y, this.target.y, 0.15);
    this.glowPos.x = lerp(this.glowPos.x, this.target.x, 0.06);
    this.glowPos.y = lerp(this.glowPos.y, this.target.y, 0.06);

    this.cursor.style.left = `${this.pos.x}px`;
    this.cursor.style.top = `${this.pos.y}px`;
    this.glow.style.left = `${this.glowPos.x}px`;
    this.glow.style.top = `${this.glowPos.y}px`;

    requestAnimationFrame(() => this.animate());
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * HERO NEURAL NETWORK CANVAS
 * ═══════════════════════════════════════════════════════════
 */
class HeroNeuralNetwork {
  constructor() {
    this.canvas = document.getElementById('neural-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.mouse = { x: -1000, y: -1000 };
    this.time = 0;
    this.resize();
    this.createNodes();
    this.bindEvents();
    this.animate();
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.scale(dpr, dpr);
    this.width = rect.width;
    this.height = rect.height;
  }

  createNodes() {
    this.nodes = [];
    const count = Math.min(80, Math.floor((this.width * this.height) / 12000));
    for (let i = 0; i < count; i++) {
      this.nodes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        baseX: 0,
        baseY: 0,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      });
    }
    this.nodes.forEach(n => { n.baseX = n.x; n.baseY = n.y; });
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.createNodes();
    });

    document.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });
  }

  animate() {
    this.time += 0.005;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Update nodes
    this.nodes.forEach(node => {
      node.x += node.vx;
      node.y += node.vy;
      node.pulse += 0.02;

      // Soft boundaries
      if (node.x < 0 || node.x > this.width) node.vx *= -1;
      if (node.y < 0 || node.y > this.height) node.vy *= -1;

      // Mouse repulsion
      const dx = node.x - this.mouse.x;
      const dy = node.y - this.mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        node.x += dx * force * 0.02;
        node.y += dy * force * 0.02;
      }
    });

    // Draw connections
    const maxDist = 150;
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const a = this.nodes[i];
        const b = this.nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(a.x, a.y);
          this.ctx.lineTo(b.x, b.y);

          const gradient = this.ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          gradient.addColorStop(0, `rgba(99, 102, 241, ${alpha})`);
          gradient.addColorStop(1, `rgba(34, 211, 238, ${alpha})`);
          this.ctx.strokeStyle = gradient;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }

    // Draw nodes
    this.nodes.forEach(node => {
      const pulse = Math.sin(node.pulse) * 0.3 + 0.7;
      const r = node.radius * pulse;

      // Glow
      const grd = this.ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 4);
      grd.addColorStop(0, `rgba(99, 102, 241, ${node.opacity * pulse * 0.5})`);
      grd.addColorStop(1, 'rgba(99, 102, 241, 0)');
      this.ctx.fillStyle = grd;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
      this.ctx.fill();

      // Core
      this.ctx.fillStyle = `rgba(200, 205, 255, ${node.opacity * pulse})`;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      this.ctx.fill();
    });

    requestAnimationFrame(() => this.animate());
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * BACKGROUND FLOATING PARTICLES
 * ═══════════════════════════════════════════════════════════
 */
class BackgroundParticles {
  constructor() {
    this.canvas = document.getElementById('bg-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.resize();
    this.createParticles();
    window.addEventListener('resize', () => { this.resize(); this.createParticles(); });
    this.animate();
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.ctx.scale(dpr, dpr);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    const count = Math.min(40, Math.floor((this.width * this.height) / 30000));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.2 + 0.05,
        opacity: Math.random() * 0.3 + 0.05,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.particles.forEach(p => {
      p.y -= p.speed;
      p.x += Math.sin(p.phase) * 0.2;
      p.phase += 0.005;

      if (p.y < -10) {
        p.y = this.height + 10;
        p.x = Math.random() * this.width;
      }

      this.ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();
    });

    requestAnimationFrame(() => this.animate());
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * SKILLS NEURAL NETWORK VISUALIZATION
 * ═══════════════════════════════════════════════════════════
 */
class SkillsNetwork {
  constructor() {
    this.canvas = document.getElementById('skills-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.tooltip = document.getElementById('skill-tooltip');
    this.mouse = { x: -1000, y: -1000 };
    this.hoveredNode = null;
    this.time = 0;
    this.nodes = [];
    this.connections = [];

    this.skillsData = [
      { name: 'Python', level: 95, category: 'core', color: '#6366f1' },
      { name: 'Machine Learning', level: 90, category: 'ml', color: '#818cf8' },
      { name: 'Deep Learning', level: 88, category: 'ml', color: '#a855f7' },
      { name: 'NLP', level: 85, category: 'specialization', color: '#22d3ee' },
      { name: 'Computer Vision', level: 82, category: 'specialization', color: '#22d3ee' },
      { name: 'PyTorch', level: 90, category: 'framework', color: '#f97316' },
      { name: 'TensorFlow', level: 80, category: 'framework', color: '#f97316' },
      { name: 'Scikit-learn', level: 88, category: 'framework', color: '#22c55e' },
      { name: 'Transformers', level: 85, category: 'ml', color: '#a855f7' },
      { name: 'Data Analysis', level: 87, category: 'core', color: '#6366f1' },
      { name: 'NumPy', level: 92, category: 'core', color: '#6366f1' },
      { name: 'Pandas', level: 90, category: 'core', color: '#6366f1' },
      { name: 'GANs', level: 75, category: 'ml', color: '#a855f7' },
      { name: 'Reinforcement Learning', level: 70, category: 'ml', color: '#a855f7' },
      { name: 'MLOps', level: 72, category: 'ops', color: '#ec4899' },
    ];

    this.connectionMap = [
      [0, 1], [0, 9], [0, 10], [0, 11],
      [1, 2], [1, 3], [1, 4], [1, 7],
      [2, 3], [2, 4], [2, 5], [2, 6], [2, 8], [2, 12], [2, 13],
      [3, 8], [4, 5], [5, 6],
      [7, 9], [7, 10], [7, 11],
      [12, 2], [13, 2], [14, 1], [14, 5], [14, 6],
    ];

    this.resize();
    this.positionNodes();
    this.bindEvents();
    this.animate();
  }

  resize() {
    const wrapper = this.canvas.parentElement;
    const rect = wrapper.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.ctx.scale(dpr, dpr);
    this.width = rect.width;
    this.height = rect.height;
  }

  positionNodes() {
    this.nodes = [];
    const cx = this.width / 2;
    const cy = this.height / 2;
    const radiusX = Math.min(this.width * 0.38, 350);
    const radiusY = Math.min(this.height * 0.35, 220);

    this.skillsData.forEach((skill, i) => {
      const angle = (i / this.skillsData.length) * Math.PI * 2 - Math.PI / 2;
      const jitter = (Math.random() - 0.5) * 30;
      const rx = radiusX + jitter;
      const ry = radiusY + jitter;

      // Inner ring for core skills
      let factor = 1;
      if (skill.category === 'core') factor = 0.55;
      if (skill.category === 'ml') factor = 0.85;
      if (skill.category === 'framework') factor = 1.1;
      if (skill.category === 'ops') factor = 1.0;

      this.nodes.push({
        x: cx + Math.cos(angle) * rx * factor,
        y: cy + Math.sin(angle) * ry * factor,
        targetX: cx + Math.cos(angle) * rx * factor,
        targetY: cy + Math.sin(angle) * ry * factor,
        radius: mapRange(skill.level, 60, 95, 18, 35),
        skill: skill,
        phase: Math.random() * Math.PI * 2,
        hovered: false,
      });
    });
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.positionNodes();
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
      this.hoveredNode = null;
      this.tooltip.classList.remove('visible');
    });
  }

  animate() {
    this.time += 0.01;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Check hover
    this.hoveredNode = null;
    this.nodes.forEach(node => {
      const dx = this.mouse.x - node.x;
      const dy = this.mouse.y - node.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      node.hovered = dist < node.radius + 10;
      if (node.hovered) this.hoveredNode = node;
    });

    // Draw connections
    this.connectionMap.forEach(([i, j]) => {
      const a = this.nodes[i];
      const b = this.nodes[j];
      if (!a || !b) return;

      const isActive = a.hovered || b.hovered;
      const alpha = isActive ? 0.4 : 0.08;

      this.ctx.beginPath();
      this.ctx.moveTo(a.x, a.y);

      // Curved connections
      const midX = (a.x + b.x) / 2 + Math.sin(this.time + i) * 10;
      const midY = (a.y + b.y) / 2 + Math.cos(this.time + j) * 10;
      this.ctx.quadraticCurveTo(midX, midY, b.x, b.y);

      const gradient = this.ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      gradient.addColorStop(0, `${a.skill.color}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`);
      gradient.addColorStop(1, `${b.skill.color}${Math.round(alpha * 255).toString(16).padStart(2, '0')}`);
      this.ctx.strokeStyle = gradient;
      this.ctx.lineWidth = isActive ? 2 : 1;
      this.ctx.stroke();

      // Animated pulse on active connections
      if (isActive) {
        const t = (this.time * 2 + i * 0.5) % 1;
        const px = a.x + (b.x - a.x) * t;
        const py = a.y + (b.y - a.y) * t;
        const pGrd = this.ctx.createRadialGradient(px, py, 0, px, py, 6);
        pGrd.addColorStop(0, `rgba(255, 255, 255, 0.6)`);
        pGrd.addColorStop(1, `rgba(255, 255, 255, 0)`);
        this.ctx.fillStyle = pGrd;
        this.ctx.beginPath();
        this.ctx.arc(px, py, 6, 0, Math.PI * 2);
        this.ctx.fill();
      }
    });

    // Draw nodes
    this.nodes.forEach(node => {
      node.phase += 0.02;
      const breathe = Math.sin(node.phase) * 2;
      const r = node.radius + breathe + (node.hovered ? 5 : 0);

      // Outer glow
      const glowSize = node.hovered ? r * 3 : r * 2;
      const grd = this.ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowSize);
      const glowAlpha = node.hovered ? 0.3 : 0.1;
      grd.addColorStop(0, node.skill.color + Math.round(glowAlpha * 255).toString(16).padStart(2, '0'));
      grd.addColorStop(1, node.skill.color + '00');
      this.ctx.fillStyle = grd;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, glowSize, 0, Math.PI * 2);
      this.ctx.fill();

      // Node body - glass effect
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      const bgAlpha = node.hovered ? 0.25 : 0.12;
      this.ctx.fillStyle = node.skill.color + Math.round(bgAlpha * 255).toString(16).padStart(2, '0');
      this.ctx.fill();

      // Border
      this.ctx.strokeStyle = node.skill.color + (node.hovered ? '99' : '44');
      this.ctx.lineWidth = node.hovered ? 2 : 1;
      this.ctx.stroke();

      // Label
      this.ctx.fillStyle = node.hovered ? '#ffffff' : 'rgba(240, 240, 245, 0.7)';
      this.ctx.font = `${node.hovered ? '600' : '500'} ${node.hovered ? 13 : 11}px Inter, sans-serif`;
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText(node.skill.name, node.x, node.y);
    });

    // Tooltip
    if (this.hoveredNode) {
      this.tooltip.innerHTML = `
        <div class="tooltip-name">${this.hoveredNode.skill.name}</div>
        <div class="tooltip-level">Proficiency: ${this.hoveredNode.skill.level}%</div>
      `;
      this.tooltip.style.left = `${this.hoveredNode.x + 30}px`;
      this.tooltip.style.top = `${this.hoveredNode.y - 20}px`;
      this.tooltip.classList.add('visible');
    } else {
      this.tooltip.classList.remove('visible');
    }

    requestAnimationFrame(() => this.animate());
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * PROJECT CARDS - 3D TILT EFFECT
 * ═══════════════════════════════════════════════════════════
 */
class ProjectCards {
  constructor() {
    this.cards = document.querySelectorAll('.project-card');
    this.init();
  }

  init() {
    this.cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / centerY * -6;
        const rotateY = (x - centerX) / centerX * 6;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

        // Update glow position
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * SCROLL ANIMATIONS
 * ═══════════════════════════════════════════════════════════
 */
class ScrollAnimations {
  constructor() {
    this.nav = document.getElementById('nav');
    this.timelineProgress = document.getElementById('timeline-progress');
    this.setupIntersectionObserver();
    this.setupNavScroll();
    this.setupActiveNav();
    this.setupTimeline();
    this.setupParallax();
  }

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseFloat(entry.target.dataset.delay || 0) * 1000;
          setTimeout(() => {
            entry.target.classList.add('animated');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
  }

  setupNavScroll() {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > 100) {
        this.nav.classList.add('scrolled');
      } else {
        this.nav.classList.remove('scrolled');
      }
      lastScroll = scrollY;
    }, { passive: true });
  }

  setupActiveNav() {
    const sections = document.querySelectorAll('.section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(section => observer.observe(section));
  }

  setupTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    const timeline = document.getElementById('timeline');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.3 });

    items.forEach(item => observer.observe(item));

    // Timeline progress
    if (timeline) {
      window.addEventListener('scroll', () => {
        const rect = timeline.getBoundingClientRect();
        const windowH = window.innerHeight;
        const start = rect.top - windowH * 0.5;
        const end = rect.bottom - windowH * 0.5;
        const total = end - start;
        const progress = clamp(-start / total * 100, 0, 100);

        if (this.timelineProgress) {
          this.timelineProgress.style.height = `${progress}%`;
        }
      }, { passive: true });
    }
  }

  setupParallax() {
    const orbs = document.querySelectorAll('.gradient-orb');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = (i + 1) * 0.05;
        orb.style.transform = `translate(${Math.sin(scrollY * 0.001 + i) * 30}px, ${scrollY * speed}px) scale(${1 + Math.sin(scrollY * 0.0005) * 0.05})`;
      });
    }, { passive: true });
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * COUNTER ANIMATION
 * ═══════════════════════════════════════════════════════════
 */
class CounterAnimation {
  constructor() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const start = performance.now();

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quart
      const ease = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(target * ease);

      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * PAGE LOAD ANIMATION
 * ═══════════════════════════════════════════════════════════
 */
class PageLoader {
  constructor() {
    this.animate();
  }

  animate() {
    // Stagger animate hero elements
    const heroElements = document.querySelectorAll('.hero-section [data-animate]');
    heroElements.forEach(el => {
      const delay = parseFloat(el.dataset.delay || 0) * 1000;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        el.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)';
      }, delay * 1000);
    });
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * SMOOTH SCROLL
 * ═══════════════════════════════════════════════════════════
 */
class SmoothScroll {
  constructor() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      });
    });
  }
}

/**
 * ═══════════════════════════════════════════════════════════
 * INITIALIZATION
 * ═══════════════════════════════════════════════════════════
 */
document.addEventListener('DOMContentLoaded', () => {
  // Check for touch device
  const isTouch = 'ontouchstart' in window;

  if (!isTouch) {
    new CustomCursor();
  }

  new HeroNeuralNetwork();
  new BackgroundParticles();
  new SkillsNetwork();
  new ProjectCards();
  new ScrollAnimations();
  new CounterAnimation();
  new PageLoader();
  new SmoothScroll();

  console.log('%c✨ Portfolio loaded', 'color: #6366f1; font-weight: bold; font-size: 14px;');
});
