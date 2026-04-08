const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    navItems.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  });
  const roles = [
    'Full-Stack Web Developer.',
    'AI & Data Science Student.',
    'UI/UX Enthusiast.',
    'Open Source Contributor.',
    'Problem Solver.'
  ];
  let ri = 0, ci = 0, del = false;
  const typedEl = document.getElementById('typed-text');

  function type() {
    const cur = roles[ri];
    typedEl.textContent = del ? cur.slice(0, ci--) : cur.slice(0, ++ci);
    if (!del && ci === cur.length) { setTimeout(() => del = true, 1600); }
    if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; }
    setTimeout(type, del ? 55 : 95);
  }
  type();

  /* ── SCROLL REVEAL ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ── SKILL BARS ── */
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-fill').forEach(fill => {
          fill.style.width = fill.dataset.w + '%';
        });
      }
    });
  }, { threshold: 0.3 });
  const skillsSection = document.getElementById('skills');
  if (skillsSection) barObserver.observe(skillsSection);

  /* ── FORM SUBMIT ── */
  function submitForm() {
    const name    = document.getElementById('fname').value.trim();
    const email   = document.getElementById('femail').value.trim();
    const subject = document.getElementById('fsubject').value.trim();
    const msg     = document.getElementById('fmsg').value.trim();
    if (!name || !email || !msg) {
      alert('Please fill in the required fields (name, email, message).');
      return;
    }
    document.getElementById('formSuccess').style.display = 'block';
    document.getElementById('fname').value = '';
    document.getElementById('femail').value = '';
    document.getElementById('fsubject').value = '';
    document.getElementById('fmsg').value = '';
    setTimeout(() => document.getElementById('formSuccess').style.display = 'none', 5000);
  }