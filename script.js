const phone = '919920697923';
const makeWhatsApp = (name = '', type = 'sell') => {
  const messages = {
    sell: `Hello M.I Scrap, my name is ${name || '___'} and I want to sell ___ scrap.`,
    tender: `Hello M.I Scrap, my name is ${name || '___'} and I want to discuss a corporate tender.`,
    franchise: `Hello M.I Scrap, my name is ${name || '___'} and I am interested in the ₹0 Investment Franchise in Maharashtra.`
  };
  return `https://wa.me/${phone}?text=${encodeURIComponent(messages[type])}`;
};

document.querySelectorAll('.wa-link').forEach(link => {
  link.href = makeWhatsApp(); link.target = '_blank'; link.rel = 'noreferrer';
});

const menu = document.querySelector('.main-nav');
const toggle = document.querySelector('.menu-toggle');
toggle.addEventListener('click', () => { const open = menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', open); });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')), {threshold:.14});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const counter = document.querySelector('[data-count]');
let counted = false;
new IntersectionObserver(([entry], obs) => {
  if (!entry.isIntersecting || counted) return; counted = true; let n = 0;
  const timer = setInterval(() => { counter.textContent = ++n + '+'; if (n >= 25) clearInterval(timer); }, 55); obs.disconnect();
}, {threshold:.7}).observe(counter);

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('.progress').style.width = `${Math.min(100, scrollY / max * 100)}%`;
  const sections = [...document.querySelectorAll('main section[id]')];
  const current = sections.reverse().find(s => scrollY >= s.offsetTop - 160);
  document.querySelectorAll('.main-nav a').forEach(a => a.classList.toggle('active', current && a.getAttribute('href') === `#${current.id}`));
}, {passive:true});

document.getElementById('lead-form').addEventListener('submit', e => {
  e.preventDefault(); const data = new FormData(e.currentTarget); window.open(makeWhatsApp(data.get('name'), 'sell'), '_blank', 'noopener');
});

const dialog = document.getElementById('enquiry-dialog');
document.querySelectorAll('.open-form').forEach(btn => btn.addEventListener('click', () => {
  const type = btn.dataset.form; dialog.querySelector('[name=type]').value = type;
  document.getElementById('dialog-title').textContent = type === 'tender' ? 'Corporate tender enquiry' : 'Franchise application'; dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.getElementById('modal-form').addEventListener('submit', e => {
  e.preventDefault(); const data = new FormData(e.currentTarget); window.open(makeWhatsApp(data.get('name'), data.get('type')), '_blank', 'noopener'); dialog.close();
});
document.getElementById('year').textContent = new Date().getFullYear();
