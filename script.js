{
  // Tabs: each section has its own address, e.g. /#publications
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const links = [...document.querySelectorAll('nav a')];
  const show = (first) => {
    const id = location.hash.slice(1);
    if (id === 'main') return;
    const tab = tabs.find(t => t.id === id) || tabs[0];
    tabs.forEach(t => t.classList.toggle('on', t === tab));
    links.forEach(a => {
      const on = a.hash === '#' + tab.id;
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
      if (on) a.parentElement.scrollLeft = a.offsetLeft - a.parentElement.offsetLeft - 40;
    });
    document.title = tab === tabs[0] ? 'Sadia Kamal' : tab.querySelector('h1').textContent + ' | Sadia Kamal';
    scrollTo(0, 0);
    if (!first) document.getElementById('main').focus({ preventScroll: true });
  };
  addEventListener('hashchange', () => show(false));
  show(true);
  addEventListener('load', () => scrollTo(0, 0));

  // Home illustration: move the highlight to the chosen phrase
  const btns = [...document.querySelectorAll('.phrases button')];
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(o => o.setAttribute('aria-pressed', o === b));
    for (const id of ['spot', 'ring'])
      document.getElementById(id).style.transform = `translate(${b.dataset.x}px,${b.dataset.y}px)`;
  }));
}
