(() => {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
    }));
  }
  const ids = ['qty', 'today', 'tomorrow', 'saleable', 'cost'];
  const fields = Object.fromEntries(ids.map(id => [id, document.getElementById(id)]));
  if (Object.values(fields).every(Boolean)) {
    const money = value => new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:0}).format(value);
    const calculate = () => {
      const q = Math.max(0, Number(fields.qty.value) || 0);
      const today = Math.max(0, Number(fields.today.value) || 0);
      const tomorrow = Math.max(0, Number(fields.tomorrow.value) || 0);
      const saleable = Math.min(100, Math.max(0, Number(fields.saleable.value) || 0)) / 100;
      const cost = Math.max(0, Number(fields.cost.value) || 0);
      const sellNow = q * today;
      const hold = q * saleable * tomorrow - cost;
      const breakEven = saleable > 0 && q > 0 ? (sellNow + cost) / (q * saleable) : 0;
      document.getElementById('sell-now').textContent = money(sellNow);
      document.getElementById('hold-value').textContent = money(hold);
      document.getElementById('break-even').textContent = `${money(breakEven)}/kg`;
      document.getElementById('verdict').textContent = hold > sellNow ? 'Under these assumptions, holding has the higher estimated net value.' : hold < sellNow ? 'Under these assumptions, selling today has the higher estimated value.' : 'Under these assumptions, both options are equal.';
    };
    ids.forEach(id => fields[id].addEventListener('input', calculate));
    calculate();
  }
})();
