/* FisioVS — interações do site (sem dependências) */
(() => {
    document.documentElement.classList.add('js');

    const header = document.querySelector('.header');
    const menu = document.getElementById('menu');
    const menuBtn = document.getElementById('menu-btn');

    /* Menu mobile */
    const setMenu = (open) => {
        menu.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

    /* Cabeçalho: sombra ao rolar e esconde ao descer */
    let last = window.scrollY;
    const onScroll = () => {
        const y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 10);
        const menuOpen = menu.classList.contains('is-open');
        header.classList.toggle('is-hidden', !menuOpen && y > last && y > 400);
        last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Revelar elementos ao entrar na tela */
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
        reveals.forEach((el, i) => {
            el.style.transitionDelay = `${(i % 4) * 70}ms`;
            io.observe(el);
        });
    } else {
        reveals.forEach((el) => el.classList.add('is-visible'));
    }

    /* Destacar item do menu da seção atual */
    const links = [...menu.querySelectorAll('a[href^="#"]')];
    const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach((s) => spy.observe(s));
    }

    /* FAQ: abrir uma pergunta fecha as outras */
    const faqs = document.querySelectorAll('.faq details');
    faqs.forEach((d) => d.addEventListener('toggle', () => {
        if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
    }));

    /* Ano no rodapé */
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    /* Medição de cliques no WhatsApp (funciona quando o Google Analytics for instalado) */
    document.querySelectorAll('[data-track]').forEach((el) => el.addEventListener('click', () => {
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'contato_whatsapp', { local: el.dataset.track });
        }
    }));
})();
