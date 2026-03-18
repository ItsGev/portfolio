// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const links  = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.classList.toggle('open');
  });
}

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    links && links.classList.remove('open');
    toggle && toggle.classList.remove('open');
  });
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  observer.observe(el);
});

// Stagger children inside reveal-group
document.querySelectorAll('.reveal-group').forEach(group => {
  const children = group.children;
  Array.from(children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 90}ms`;
    child.classList.add('reveal-child');
  });
  const go = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      Array.from(children).forEach(c => c.classList.add('visible'));
      go.unobserve(group);
    }
  }, { threshold: 0.08 });
  go.observe(group);
});
