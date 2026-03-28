function handleSubmit(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  const btn = e.target.querySelector('button');
  btn.textContent = 'You\'re on the list!';
  btn.disabled = true;
  input.disabled = true;
  input.value = '';
  input.placeholder = 'Thanks! We\'ll be in touch.';
}

// ---- BOOK A CALL ANIMATION ----

// Inject modal + styles
const style = document.createElement('style');
style.textContent = `
  .bac-overlay {
    position: fixed;
    inset: 0;
    background: rgba(13,17,23,0);
    backdrop-filter: blur(0px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.35s, backdrop-filter 0.35s;
    pointer-events: none;
  }
  .bac-overlay.visible {
    background: rgba(13,17,23,0.6);
    backdrop-filter: blur(6px);
    pointer-events: all;
  }
  .bac-modal {
    background: #fff;
    border-radius: 24px;
    padding: 48px 40px 40px;
    max-width: 440px;
    width: calc(100% - 48px);
    text-align: center;
    box-shadow: 0 32px 80px rgba(0,0,0,0.2);
    transform: translateY(40px) scale(0.95);
    opacity: 0;
    transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease;
    position: relative;
  }
  .bac-overlay.visible .bac-modal {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  .bac-icon {
    width: 64px;
    height: 64px;
    background: #eff6ff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    margin: 0 auto 20px;
  }
  .bac-modal h2 {
    font-size: 1.4rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    margin-bottom: 10px;
    color: #0d1117;
  }
  .bac-modal p {
    font-size: 0.9rem;
    color: #6b7280;
    line-height: 1.6;
    margin-bottom: 28px;
  }
  .bac-slots {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 24px;
  }
  .bac-slot {
    border: 1.5px solid #e5e7eb;
    border-radius: 10px;
    padding: 12px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s, transform 0.15s;
    font-size: 0.88rem;
    font-weight: 600;
    color: #0d1117;
  }
  .bac-slot:hover {
    border-color: #2563eb;
    background: #eff6ff;
    transform: translateX(3px);
  }
  .bac-slot .slot-time { color: #2563eb; font-size: 0.8rem; font-weight: 500; }
  .bac-confirm-btn {
    width: 100%;
    padding: 13px;
    background: #2563eb;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    font-family: inherit;
    transition: background 0.2s, transform 0.15s;
  }
  .bac-confirm-btn:hover { background: #1d4ed8; transform: translateY(-1px); }
  .bac-close {
    position: absolute;
    top: 16px;
    right: 16px;
    background: #f3f4f6;
    border: none;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    font-size: 1rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6b7280;
    transition: background 0.2s;
  }
  .bac-close:hover { background: #e5e7eb; }

  /* ripple */
  .bac-ripple {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    background: rgba(255,255,255,0.4);
    animation: bac-ripple-anim 0.55s linear;
    pointer-events: none;
  }
  @keyframes bac-ripple-anim {
    to { transform: scale(4); opacity: 0; }
  }

  /* success state */
  .bac-success {
    display: none;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  .bac-success.show { display: flex; }
  .bac-checkmark {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: #dcfce7;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    animation: bac-pop 0.4s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes bac-pop {
    from { transform: scale(0); }
    to   { transform: scale(1); }
  }
  .bac-success h3 { font-size: 1.2rem; font-weight: 800; color: #0d1117; }
  .bac-success p  { font-size: 0.88rem; color: #6b7280; text-align: center; line-height: 1.5; }
`;
document.head.appendChild(style);

// Build modal HTML
const overlay = document.createElement('div');
overlay.className = 'bac-overlay';
overlay.innerHTML = `
  <div class="bac-modal" role="dialog" aria-modal="true" aria-label="Book a strategy call">
    <button class="bac-close" aria-label="Close">✕</button>

    <div class="bac-main">
      <div class="bac-icon">📅</div>
      <h2>Book your free strategy call</h2>
      <p>45 minutes with a senior growth strategist. We'll audit your funnel and send you a prioritized action plan.</p>
      <div class="bac-slots">
        <div class="bac-slot">
          <span>Mon, Mar 24 · 10:00 AM EST</span>
          <span class="slot-time">45 min</span>
        </div>
        <div class="bac-slot">
          <span>Tue, Mar 25 · 2:00 PM EST</span>
          <span class="slot-time">45 min</span>
        </div>
        <div class="bac-slot">
          <span>Wed, Mar 26 · 11:00 AM EST</span>
          <span class="slot-time">45 min</span>
        </div>
      </div>
      <button class="bac-confirm-btn">Confirm booking</button>
    </div>

    <div class="bac-success">
      <div class="bac-checkmark">✓</div>
      <h3>You're booked!</h3>
      <p>Check your inbox for a calendar invite.<br/>We can't wait to dig into your funnel.</p>
    </div>
  </div>
`;
document.body.appendChild(overlay);

const modal     = overlay.querySelector('.bac-modal');
const mainView  = overlay.querySelector('.bac-main');
const successView = overlay.querySelector('.bac-success');
const closeBtn  = overlay.querySelector('.bac-close');
const confirmBtn = overlay.querySelector('.bac-confirm-btn');
const slots     = overlay.querySelectorAll('.bac-slot');

let selectedSlot = null;

function openModal() {
  overlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
  selectedSlot = null;
  slots.forEach(s => s.style.borderColor = '');
  mainView.style.display = '';
  successView.classList.remove('show');
}

function closeModal() {
  overlay.classList.remove('visible');
  document.body.style.overflow = '';
}

// Ripple effect on button click
function addRipple(btn, e) {
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top  - size / 2;
  const ripple = document.createElement('span');
  ripple.className = 'bac-ripple';
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
  btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

// Attach to all "Book a call" / "Book" links
document.querySelectorAll('a[href="#cta"]').forEach(link => {
  const text = link.textContent.toLowerCase();
  if (text.includes('book') || text.includes('strategy') || text.includes('call')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      addRipple(link, e);
      setTimeout(openModal, 120);
    });
  }
});

// Slot selection
slots.forEach(slot => {
  slot.addEventListener('click', () => {
    slots.forEach(s => s.style.borderColor = '');
    slot.style.borderColor = '#2563eb';
    selectedSlot = slot;
  });
});

// Confirm
confirmBtn.addEventListener('click', () => {
  mainView.style.display = 'none';
  successView.classList.add('show');
  setTimeout(closeModal, 2800);
});

// Close
closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ---- FAQ ACCORDION ----
document.querySelectorAll('.faq__question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq__item');
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq__item.open').forEach(el => {
      el.classList.remove('open');
      el.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
    });
    // Open clicked if it was closed
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ---- STICKY CTA BAR ----
const stickyBar = document.createElement('div');
stickyBar.className = 'sticky-bar';
stickyBar.innerHTML = `
  <p>Ready to grow your SaaS?</p>
  <a href="#cta" class="btn btn--primary">Book a free strategy call</a>
`;
document.body.appendChild(stickyBar);

// Attach modal handler to sticky bar button
const stickyBtn = stickyBar.querySelector('a');
stickyBtn.addEventListener('click', e => {
  e.preventDefault();
  addRipple(stickyBtn, e);
  setTimeout(openModal, 120);
});

// Show bar when hero scrolls out of view
const heroSection = document.querySelector('.hero');
const heroObserver = new IntersectionObserver(
  ([entry]) => stickyBar.classList.toggle('visible', !entry.isIntersecting),
  { threshold: 0 }
);
heroObserver.observe(heroSection);

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

// Apply stagger delays to grid children and observe all .reveal elements
document.querySelectorAll('.reveal').forEach((el, i) => {
  // Stagger siblings within the same grid/list parent
  const parent = el.parentElement;
  const siblings = Array.from(parent.querySelectorAll(':scope > .reveal'));
  if (siblings.length > 1) {
    const idx = siblings.indexOf(el);
    el.style.transitionDelay = `${idx * 80}ms`;
  }
  revealObserver.observe(el);
});
