(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme-toggle');
  const setThemeLabel = () => theme.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  setThemeLabel();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('rp-theme', root.dataset.theme); } catch {}
    setThemeLabel();
  });
  const menu = document.querySelector('#menu-toggle');
  const nav = document.querySelector('#site-nav');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open menu'); };
  menu.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(opened));
    menu.setAttribute('aria-label', opened ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e=>{if(e.key==='Escape')closeMenu()});
  window.addEventListener('resize', () => { if(innerWidth>700) closeMenu(); });
  const filters = Array.from(document.querySelectorAll('.filter'));
  filters.forEach(button => button.addEventListener('click', () => {
    const selection=button.dataset.filter;
    filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
    document.querySelectorAll('.project-grid > [data-category]').forEach(card=>{
      card.hidden=selection!=='all'&&card.dataset.category!==selection;
      if(!card.hidden)card.classList.add('visible');
    });
  }));
  if('IntersectionObserver' in window){
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      root.classList.add('js-animate');
      const reveal = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target);}
        });
      },{threshold:.08,rootMargin:"0px 0px -10px 0px"});
      document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));
    }
    const sectionIds = Array.from(nav.querySelectorAll('a')).map(a=>a.getAttribute('href').slice(1));
    const mark = () => {
      let active = 'about';
      sectionIds.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=145)active=id;});
      nav.querySelectorAll('a').forEach(a=>{const selected=a.hash==='#'+active;a.classList.toggle('current',selected); if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    };
    window.addEventListener('scroll',mark,{passive:true});mark();
  }
})();
