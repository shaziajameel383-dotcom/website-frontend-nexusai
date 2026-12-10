/**
 * NexusAI - Complete Multi-Page Enterprise Script Engine
 * Handles Loader, Scroll Progress, Canvas Neural Network, Custom Cursor,
 * Active Page Link Detection, Pricing Switch, Search Filters, Password Strength, Touch Swipe Marquee, and Live Chat.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. LOADING SCREEN & SCROLL PROGRESS BAR
     -------------------------------------------------------------------------- */
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('fade-out');
    }, 400);
  }

  const progressBar = document.getElementById('scroll-progress-bar');
  window.addEventListener('scroll', () => {
    if (progressBar) {
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / (height || 1)) * 100;
      progressBar.style.width = `${scrolled}%`;
    }
  });

  /* --------------------------------------------------------------------------
     2. DYNAMIC FOOTER YEAR & ACTIVE NAV PAGE HIGHLIGHT
     -------------------------------------------------------------------------- */
  const yearTarget = document.getElementById('year-target');
  if (yearTarget) {
    yearTarget.textContent = new Date().getFullYear();
  }

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* --------------------------------------------------------------------------
     3. CUSTOM CURSOR & SPOTLIGHT FOLLOWER
     -------------------------------------------------------------------------- */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (cursorDot) {
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }

    document.body.style.setProperty('--mouse-x', `${mouseX}px`);
    document.body.style.setProperty('--mouse-y', `${mouseY}px`);
  });

  function renderCursorRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    if (cursorRing) {
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
    }
    requestAnimationFrame(renderCursorRing);
  }
  requestAnimationFrame(renderCursorRing);

  const hoverables = document.querySelectorAll('a, button, input, textarea, select, .bento-card, .price-card, .faq-item, .prompt-btn, .partner-card, .help-card, .team-card');
  hoverables.forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
  });

  /* --------------------------------------------------------------------------
     4. CANVAS NEURAL PARTICLE NETWORK
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 18), 70);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#00C2A8' : '#7C3AED';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 194, 168, ${0.25 - dist / 560})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        const mdx = particles[i].x - mouseX;
        const mdy = particles[i].y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouseX, mouseY);
          ctx.strokeStyle = `rgba(0, 229, 195, ${0.4 - mdist / 400})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* --------------------------------------------------------------------------
     5. NAVBAR SCROLL & MOBILE DRAWER
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }

    if (backToTopBtn) {
      if (window.scrollY > 400) backToTopBtn.classList.add('visible');
      else backToTopBtn.classList.remove('visible');
    }
  });

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-link, .mobile-drawer-actions a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        mobileDrawer.classList.remove('open');
      });
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     6. ANIMATED STATS COUNTER
     -------------------------------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.counter');
  const decimalNumbers = document.querySelectorAll('.counter-decimal');
  let hasCounted = false;
  const statsSection = document.getElementById('stats');

  function startCounters() {
    statNumbers.forEach((el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      let count = 0;
      const speed = Math.ceil(target / 60);

      const updateCount = () => {
        count += speed;
        if (count >= target) {
          el.textContent = target.toLocaleString();
        } else {
          el.textContent = count.toLocaleString();
          requestAnimationFrame(updateCount);
        }
      };
      updateCount();
    });

    decimalNumbers.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-target'));
      let count = 0.0;
      const interval = setInterval(() => {
        count += 1.65;
        if (count >= target) {
          el.textContent = target.toFixed(2);
          clearInterval(interval);
        } else {
          el.textContent = count.toFixed(2);
        }
      }, 30);
    });
  }

  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasCounted) {
            hasCounted = true;
            startCounters();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(statsSection);
  }

  /* --------------------------------------------------------------------------
     7. INTERACTIVE PLAYGROUND DEMO ENGINE
     -------------------------------------------------------------------------- */
  const promptBtns = document.querySelectorAll('.prompt-btn');
  const demoInputField = document.getElementById('demo-input-field');
  const runDemoBtn = document.getElementById('run-demo-btn');
  const typingTarget = document.getElementById('typing-text-target');
  const copyDemoBtn = document.getElementById('copy-demo-btn');

  const demoResponses = {
    "Write a high-converting landing page headline for an AI startup.": 
      "🚀 NexusAI Response:\n\n\"Build Smarter with Artificial Intelligence. Autonomous agents, predictive analytics, and instant workflows designed for modern engineering teams.\"",
    "Analyze Python API endpoint code for potential rate limit security issues.": 
      "🛡️ Nexus Security Analysis:\n\n1. Found un-throttled endpoint `@app.route('/v1/query')`.\n2. Recommended Fix: Attach `RedisRateLimiter(max_req=100, window=60)`.\n3. Risk Score: Reduced from HIGH to SAFE (0.01ms latency penalty).",
    "Summarize customer feedback metrics into a executive summary slide.": 
      "📊 Executive Telemetry Summary:\n\n• Customer Satisfaction: 98.4% (+4.2% YoY)\n• Primary Value Driver: Low latency neural routing (12ms average)\n• Top Feature Request: Multi-agent orchestration workflows (Shipped in v3.0).",
    "Generate a GraphQL query schema for fetching autonomous agent telemetry.": 
      "⚡ Generated GraphQL Schema:\n\nquery GetAgentTelemetry($agentId: ID!) {\n  agent(id: $agentId) {\n    status\n    throughputTokensPerSec\n    latencyMs\n    activeWorkflows {\n      id\n      name\n      executionTime\n    }\n  }\n}"
  };

  let typingInterval = null;

  function streamTypingText(text) {
    if (!typingTarget) return;
    typingTarget.textContent = '';
    let index = 0;
    if (typingInterval) clearInterval(typingInterval);

    typingInterval = setInterval(() => {
      if (index < text.length) {
        typingTarget.textContent += text.charAt(index);
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 15);
  }

  if (typingTarget) {
    const defaultPrompt = "Write a high-converting landing page headline for an AI startup.";
    streamTypingText(demoResponses[defaultPrompt]);
  }

  promptBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      promptBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const promptText = btn.getAttribute('data-prompt');
      if (demoInputField) demoInputField.value = promptText;
      const resp = demoResponses[promptText] || `🤖 NexusAI Response:\n\nProcessing request: "${promptText}"...\nExecution complete in 12ms. All constraints satisfied.`;
      streamTypingText(resp);
    });
  });

  if (runDemoBtn && demoInputField) {
    runDemoBtn.addEventListener('click', () => {
      const customPrompt = demoInputField.value.trim();
      if (!customPrompt) return;
      const resp = demoResponses[customPrompt] || `🤖 NexusAI Custom Execution:\n\nRan query: "${customPrompt}"\nResult: 1,420,000 data points indexed in 14ms using Nexus-4o Neural Model.`;
      streamTypingText(resp);
    });
  }

  if (copyDemoBtn && typingTarget) {
    copyDemoBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(typingTarget.textContent).then(() => {
        const copyText = copyDemoBtn.querySelector('span');
        if (copyText) {
          copyText.textContent = 'Copied!';
          setTimeout(() => (copyText.textContent = 'Copy'), 2000);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. PRICING TOGGLE SWITCH
     -------------------------------------------------------------------------- */
  const pricingToggle = document.getElementById('pricing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');
  const proPrice = document.getElementById('pro-price');
  const proBillingNote = document.getElementById('pro-billing-note');

  if (pricingToggle) {
    pricingToggle.addEventListener('change', () => {
      const isYearly = pricingToggle.checked;

      if (isYearly) {
        if (labelMonthly) labelMonthly.classList.remove('active');
        if (labelYearly) labelYearly.classList.add('active');
        if (proPrice) proPrice.textContent = proPrice.getAttribute('data-yearly');
        if (proBillingNote) proBillingNote.textContent = 'Billed annually ($276/yr)';
      } else {
        if (labelYearly) labelYearly.classList.remove('active');
        if (labelMonthly) labelMonthly.classList.add('active');
        if (proPrice) proPrice.textContent = proPrice.getAttribute('data-monthly');
        if (proBillingNote) proBillingNote.textContent = 'Billed monthly';
      }
    });
  }

  /* --------------------------------------------------------------------------
     9. FAQ ACCORDION & REAL-TIME SEARCH FILTER
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        faqItems.forEach((other) => {
          other.classList.remove('active');
          const btn = other.querySelector('.faq-question');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  const faqSearchInput = document.getElementById('faq-search-input');
  const categoryBtns = document.querySelectorAll('.cat-btn');

  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', () => {
      const query = faqSearchInput.value.toLowerCase().trim();
      faqItems.forEach((item) => {
        const question = item.querySelector('.faq-question span').textContent.toLowerCase();
        const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
        if (question.includes(query) || answer.includes(query)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-category');
      faqItems.forEach((item) => {
        const itemCat = item.getAttribute('data-category');
        if (cat === 'all' || itemCat === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     10. HELP CENTER LIVE CHAT SIMULATOR
     -------------------------------------------------------------------------- */
  const chatBody = document.getElementById('chat-widget-body');
  const chatInput = document.getElementById('chat-widget-input-field');
  const chatSendBtn = document.getElementById('chat-widget-send');

  function appendChatMessage(sender, text, isAi = false) {
    if (!chatBody) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg ${isAi ? 'ai-msg' : 'user-msg'}`;
    msgDiv.innerHTML = `<span class="msg-sender">${sender}</span><p>${text}</p>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', () => {
      const text = chatInput.value.trim();
      if (!text) return;
      appendChatMessage('You', text, false);
      chatInput.value = '';

      setTimeout(() => {
        appendChatMessage('Nexus Assistant', `Thanks for reaching out! Regarding "${text}", our support engineers have been notified. How else can we help?`, true);
      }, 1000);
    });
  }

  /* --------------------------------------------------------------------------
     11. FORM VALIDATION (CONTACT, LOGIN, SIGNUP)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const contactAlert = document.getElementById('contact-alert');

  if (contactForm && contactAlert) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactAlert.style.color = '#00E5C3';
      contactAlert.textContent = '✓ Message Sent Successfully! Our enterprise team will respond within 2 hours.';
      contactForm.reset();
      setTimeout(() => (contactAlert.textContent = ''), 5000);
    });
  }

  const signupPass = document.getElementById('signup-password');
  const strengthMeter = document.getElementById('strength-meter-fill');

  if (signupPass && strengthMeter) {
    signupPass.addEventListener('input', () => {
      const val = signupPass.value;
      let score = 0;
      if (val.length >= 8) score += 25;
      if (/[A-Z]/.test(val)) score += 25;
      if (/[0-9]/.test(val)) score += 25;
      if (/[^A-Za-z0-9]/.test(val)) score += 25;

      strengthMeter.style.width = `${score}%`;
      if (score <= 25) strengthMeter.style.backgroundColor = '#EF4444';
      else if (score <= 50) strengthMeter.style.backgroundColor = '#F59E0B';
      else if (score <= 75) strengthMeter.style.backgroundColor = '#3B82F6';
      else strengthMeter.style.backgroundColor = '#00E5C3';
    });
  }

  /* --------------------------------------------------------------------------
     12. NEWSLETTER FORM HANDLER
     -------------------------------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterMsg = document.getElementById('newsletter-msg');

  if (newsletterForm && newsletterEmail && newsletterMsg) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = newsletterEmail.value.trim();
      if (email) {
        newsletterMsg.style.color = '#00E5C3';
        newsletterMsg.textContent = '✓ Subscribed! Welcome to NexusAI updates.';
        newsletterEmail.value = '';
        setTimeout(() => (newsletterMsg.textContent = ''), 4000);
      }
    });
  }
});
