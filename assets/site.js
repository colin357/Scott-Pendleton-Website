// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  }));
}

// Footer year
const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();

// Contact form: opens the visitor's email app addressed to Scott
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const body = `Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nEmail: ${f.get('email')}\nReaching out as: ${f.get('type')}\n\n${f.get('message')}`;
    location.href = `mailto:scott.pendleton@stockton.com?subject=${encodeURIComponent('Website inquiry from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
  });
}

// Payment calculator
const calc = document.getElementById('calc');
if (calc) {
  const money = n => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const num = name => parseFloat(calc.elements[name].value.replace(/[^0-9.]/g, '')) || 0;
  const out = id => document.getElementById(id);

  const update = () => {
    const price = num('price');
    const downPct = Math.min(num('down'), 100);
    const rate = num('rate') / 100 / 12;
    const months = num('term') * 12;
    const taxes = num('taxes') / 12;
    const ins = num('insurance') / 12;

    const loan = price * (1 - downPct / 100);
    const pi = months === 0 ? 0 : rate === 0 ? loan / months : loan * rate / (1 - Math.pow(1 + rate, -months));
    const total = pi + taxes + ins;

    out('c-total').textContent = money(total);
    out('c-loan').textContent = money(loan);
    out('c-down').textContent = money(price - loan);
    out('c-pi').textContent = money(pi);
    out('c-tax').textContent = money(taxes);
    out('c-ins').textContent = money(ins);
  };
  calc.addEventListener('input', update);
  update();
}
