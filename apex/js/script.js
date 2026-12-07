/* Apex Career Academy – main script */
(() => {
'use strict';

/* ===== EDIT THESE ===== */
const CONFIG = {
  whatsappNumber: '',            // e.g. '919876543210' (country code + number, no + or spaces)
  mapQuery: 'Indore, Madhya Pradesh', // replace with the academy's real address
  social: { facebook: '', instagram: '', youtube: '' } // full profile URLs
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== Header / nav ===== */
const header = $('#header'), menu = $('#navMenu'), toggle = $('#menuToggle');
const setMenu = open => {
  menu.classList.toggle('mobile-active', open); toggle.classList.toggle('active', open);
  header.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
};
toggle.addEventListener('click', e => { e.stopPropagation(); setMenu(!menu.classList.contains('mobile-active')); });
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
$$('.nav-link').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const scrollTopBtn = $('#scrollTop');
const onScroll = () => {
  header.classList.toggle('scrolled', scrollY > 30);
  scrollTopBtn.classList.toggle('show', scrollY > 600);
};
const bar = document.createElement('div'); bar.className = 'scroll-progress'; document.body.prepend(bar);
const heroBg = $('.hero-bg');
const onScrollFx = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  if (heroBg && !reduce && scrollY < innerHeight) heroBg.style.transform = `translateY(${scrollY * .18}px) scale(1.08)`;
};
addEventListener('scroll', () => { onScroll(); onScrollFx(); }, { passive: true }); onScroll(); onScrollFx();
$$('.feature-card,.course-card,.faculty-card,.achievement-card,.contact-card,.testimonial-card,.mission-card').forEach(c => {
  c.classList.add('spot');
  c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
});
scrollTopBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

/* active nav link */
const links = $$('.nav-link');
const secObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(l => { const s = $(l.getAttribute('href')); if (s) secObs.observe(s); });

/* ===== Image fallback (never show a broken image) ===== */
document.addEventListener('error', e => {
  const img = e.target;
  if (img.tagName === 'IMG') img.style.display = 'none';
}, true);

/* ===== Hero entrance ===== */

/* ===== Scroll reveal ===== */
const revealSel = '.section-heading,.about-image-card,.about-content,.feature-card,.course-card,.faculty-card,.result-stat,.achievement-card,.results-cta,.testimonial-card,.gallery-item,.faq-item,.faq-heading,.enquiry-box,.contact-card,.map-placeholder,.mission-card,.why-heading';
$$(revealSel).forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--d', (i % 4) * 0.08 + 's'); });
const revObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); revObs.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => revObs.observe(el));

/* ===== Counters ===== */
const fmt = n => n >= 1000 ? n.toLocaleString('en-IN') : String(n);
const countUp = el => {
  const t = +(el.dataset.target || el.dataset.result);
  if (reduce) { el.textContent = fmt(t); return; }
  const start = performance.now(), dur = 1800;
  const step = now => {
    const p = Math.min((now - start) / dur, 1), v = Math.round(t * (1 - Math.pow(1 - p, 3)));
    el.textContent = fmt(v);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const cObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { countUp(e.target); cObs.unobserve(e.target); }
}), { threshold: .6 });
$$('[data-target],[data-result]').forEach(el => cObs.observe(el));

/* ===== Course modal ===== */
const COURSES = {
  competitive: { tag: 'POPULAR', title: 'Competitive Exam Preparation', desc: 'Structured preparation for competitive examinations with focused practice, regular assessments and performance analysis.', dur: '12 Months', for: 'Aspirants', f: ['Complete study material', 'Weekly tests with analysis', 'Doubt-solving support', 'Strategy and time-management sessions'] },
  foundation: { tag: 'FOUNDATION', title: 'Foundation Courses', desc: 'Build strong fundamentals through concept-based learning and consistent academic practice.', dur: '10 Months', for: 'Classes 8–10', f: ['Concept-building classes', 'Practice sheets', 'Progress tracking', 'Early exposure to competitive thinking'] },
  academic: { tag: 'ACADEMICS', title: 'School Academic Classes', desc: 'Comprehensive academic support designed to improve understanding, confidence and exam preparation.', dur: '12 Months', for: 'Classes 9–12', f: ['Subject-expert faculty', 'Regular tests', 'Revision sessions', 'Board-exam focused practice'] },
  mathscience: { tag: 'SKILLS', title: 'Mathematics & Science', desc: 'Strengthen analytical thinking and scientific understanding through guided practice.', dur: '6 Months', for: 'Students', f: ['Concept sessions', 'Problem-solving practice', 'Doubt classes', 'Topic-wise assessments'] },
  english: { tag: 'COMMUNICATION', title: 'English & Communication', desc: 'Improve grammar, vocabulary, communication and confidence through practical learning.', dur: '4 Months', for: 'All Levels', f: ['Grammar practice', 'Vocabulary building', 'Speaking sessions', 'Reading and writing exercises'] },
  career: { tag: 'GUIDANCE', title: 'Career Guidance Program', desc: 'Explore academic and career options with structured guidance and personalized mentoring.', dur: '8 Weeks', for: 'Students', f: ['Career planning', 'One-to-one mentorship', 'Goal setting', 'Stream and course selection help'] }
};
const modal = $('#courseModal'); let lastFocus = null, modalCourse = '';
const openModal = key => {
  const c = COURSES[key]; if (!c) return;
  modalCourse = key; lastFocus = document.activeElement;
  $('#modalTag').textContent = c.tag; $('#modalTitle').textContent = c.title; $('#modalDescription').textContent = c.desc;
  $('#modalDuration').textContent = c.dur; $('#modalSuitable').textContent = c.for;
  $('#modalFeatures').innerHTML = c.f.map(x => `<li>${x}</li>`).join('');
  modal.classList.add('active'); document.body.style.overflow = 'hidden'; $('#modalClose').focus();
};
const closeModal = () => { modal.classList.remove('active'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
$$('.course-details-btn').forEach(b => b.addEventListener('click', () => openModal(b.dataset.course)));
$('#modalClose').addEventListener('click', closeModal);
$('#modalOverlay').addEventListener('click', closeModal);
$('#modalEnquire').addEventListener('click', () => { $('#courseSelect').value = modalCourse; closeModal(); });

/* ===== Gallery lightbox ===== */
const lb = $('#galleryLightbox'), items = $$('.gallery-item'); let lbIndex = 0;
const lbContent = $('.lightbox-placeholder');
lbContent.insertAdjacentHTML('afterbegin', '<img id="lightboxImage" alt="">');
lb.querySelector('.lightbox-content').insertAdjacentHTML('beforeend', '<button class="lb-nav lb-prev" aria-label="Previous image">‹</button><button class="lb-nav lb-next" aria-label="Next image">›</button>');
const showLb = i => {
  lbIndex = (i + items.length) % items.length;
  const it = items[lbIndex], img = $('img', it), im = $('#lightboxImage');
  im.style.display = ''; im.src = img ? img.src.replace(/w=\d+/, 'w=1600') : ''; im.alt = it.dataset.image;
  $('#lightboxNumber').textContent = String(lbIndex + 1).padStart(2, '0');
  $('#lightboxTitle').textContent = it.dataset.image;
  lbContent.querySelector('p').textContent = $('small', it).textContent;
};
const openLb = i => { showLb(i); lb.classList.add('active'); document.body.style.overflow = 'hidden'; };
const closeLb = () => { lb.classList.remove('active'); document.body.style.overflow = ''; };
items.forEach((it, i) => it.addEventListener('click', () => openLb(i)));
$('#lightboxClose').addEventListener('click', closeLb); $('#lightboxOverlay').addEventListener('click', closeLb);
$('.lb-prev').addEventListener('click', () => showLb(lbIndex - 1)); $('.lb-next').addEventListener('click', () => showLb(lbIndex + 1));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeLb(); }
  if (lb.classList.contains('active')) { if (e.key === 'ArrowLeft') showLb(lbIndex - 1); if (e.key === 'ArrowRight') showLb(lbIndex + 1); }
});

/* ===== FAQ accordion ===== */
$$('.faq-item').forEach(item => {
  const q = $('.faq-question', item), a = $('.faq-answer', item);
  q.setAttribute('aria-expanded', 'false');
  q.addEventListener('click', () => {
    const open = !item.classList.contains('active');
    $$('.faq-item.active').forEach(o => { o.classList.remove('active'); $('.faq-question', o).setAttribute('aria-expanded', 'false'); });
    if (open) { item.classList.add('active'); q.setAttribute('aria-expanded', 'true'); }
  });
});

/* ===== Testimonial slider ===== */
const track = $('.testimonial-grid');
if (track) {
  const cards = $$('.testimonial-card', track);
  const wrap = document.createElement('div'); wrap.className = 'slider-wrap';
  track.parentNode.insertBefore(wrap, track); wrap.appendChild(track);
  wrap.insertAdjacentHTML('beforeend', '<div class="slider-controls"><button class="slider-btn" data-d="-1" aria-label="Previous testimonial">‹</button><div class="slider-dots"></div><button class="slider-btn" data-d="1" aria-label="Next testimonial">›</button></div>');
  const dots = $('.slider-dots', wrap);
  const perView = () => innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3;
  const pages = () => Math.max(cards.length - perView() + 1, 1);
  const stepW = () => cards[0].getBoundingClientRect().width + 15;
  const idx = () => Math.min(Math.round(track.scrollLeft / stepW()), pages() - 1);
  const buildDots = () => { dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button aria-label="Go to testimonial ${i + 1}"></button>`).join(''); mark(); };
  const mark = () => $$('button', dots).forEach((d, i) => d.classList.toggle('active', i === idx()));
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(i, pages() - 1)) * stepW(), behavior: reduce ? 'auto' : 'smooth' });
  wrap.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.d) { const n = idx() + +b.dataset.d; go(n < 0 ? pages() - 1 : n >= pages() ? 0 : n); }
    else if (b.parentNode === dots) go($$('button', dots).indexOf(b));
  });
  track.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
  addEventListener('resize', buildDots); buildDots();
  let timer; const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(idx() + 1 >= pages() ? 0 : idx() + 1), 6000); };
  wrap.addEventListener('pointerenter', () => clearInterval(timer)); wrap.addEventListener('pointerleave', auto); auto();
}

/* ===== WhatsApp + Map + Socials (config driven) ===== */
const waUrl = text => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
const wa = $('.floating-whatsapp');
if (CONFIG.whatsappNumber) { wa.href = waUrl('Hello Apex Career Academy, I would like to know more about your courses.'); wa.target = '_blank'; wa.rel = 'noopener'; }
else wa.title = 'WhatsApp number not configured – opens enquiry form';
const actions = $('.contact-actions');
if (actions) {
  const b = document.createElement('a'); b.className = 'btn btn-wa'; b.textContent = 'WhatsApp Enquiry';
  b.href = CONFIG.whatsappNumber ? waUrl('Hello Apex Career Academy, I have an enquiry.') : '#enquiry';
  if (CONFIG.whatsappNumber) { b.target = '_blank'; b.rel = 'noopener'; }
  actions.insertBefore(b, actions.children[1]);
  const dir = $('.contact-secondary', actions);
  dir.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONFIG.mapQuery); dir.target = '_blank'; dir.rel = 'noopener';
}
const mapBox = $('.map-placeholder');
if (mapBox) mapBox.insertAdjacentHTML('beforeend', `<iframe title="Apex Career Academy location map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed"></iframe>`);
const soc = $('.footer-brand');
const labels = { facebook: 'f', instagram: 'in', youtube: '▶' };
const sHtml = Object.entries(CONFIG.social).filter(([, u]) => u).map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${k}">${labels[k]}</a>`).join('');
if (sHtml && soc) soc.insertAdjacentHTML('beforeend', `<div class="socials">${sHtml}</div>`);

/* ===== Enquiry form validation ===== */
const form = $('#enquiryForm'), msg = $('#formMessage');
const rules = {
  studentName: v => v.trim().length >= 2 || 'Enter the student’s name.',
  phone: v => /^[6-9]\d{9}$/.test(v.trim()) || 'Enter a valid 10-digit Indian mobile number.',
  email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address.',
  course: v => !!v || 'Select a course.'
};
const check = el => {
  const r = rules[el.name]; if (!r) return true;
  const res = r(el.value), g = el.closest('.form-group'); let err = $('.field-error', g);
  if (!err) { err = document.createElement('small'); err.className = 'field-error'; g.appendChild(err); }
  g.classList.toggle('invalid', res !== true); err.textContent = res === true ? '' : res;
  el.setAttribute('aria-invalid', res !== true); return res === true;
};
$$('input,select', form).forEach(el => { el.addEventListener('blur', () => check(el)); el.addEventListener('input', () => el.closest('.form-group').classList.contains('invalid') && check(el)); });
$('#phone').addEventListener('input', e => e.target.value = e.target.value.replace(/\D/g, ''));
const show = (type, html) => { msg.className = 'form-message show ' + type; msg.innerHTML = html; };
form.setAttribute('novalidate', '');
form.addEventListener('submit', e => {
  e.preventDefault();
  const ok = $$('input,select', form).map(check).every(Boolean);
  if (!ok) { show('error', 'Please fix the highlighted fields and try again.'); const f = $('.invalid input,.invalid select', form); f && f.focus(); return; }
  const d = Object.fromEntries(new FormData(form));
  const course = $('#courseSelect').selectedOptions[0].textContent.trim();
  const text = `New enquiry – Apex Career Academy\nStudent: ${d.studentName}\nParent: ${d.parentName || '-'}\nPhone: ${d.phone}\nEmail: ${d.email || '-'}\nCourse: ${course}\nClass: ${d.qualification || '-'}\nBatch: ${d.batch || '-'}\nMessage: ${d.message || '-'}`;
  if (CONFIG.whatsappNumber) {
    show('success', `Details are ready. <a href="${waUrl(text)}" target="_blank" rel="noopener">Tap here to send this enquiry on WhatsApp</a>.`);
    open(waUrl(text), '_blank', 'noopener');
    form.reset();
  } else {
    show('error', 'Form is valid, but no backend or WhatsApp number is connected yet, so nothing was sent. Add the academy’s number in <b>js/script.js</b> (CONFIG.whatsappNumber) or connect a form service.');
  }
});
})();
