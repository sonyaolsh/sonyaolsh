(function () {
  const D = window.SITE;
  D.videos = D.videos.filter(v => !v.tags.includes('concert'));
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- тексти UA / EN ---------- */
  const T = {
    uk: {
      'nav.photo': 'Фото', 'door.photoK': 'Концерти · репортаж · портрети', 'door.videoK': 'Ідея · монтаж · зйомка',
      'sub.concerts': 'Концерти', 'sub.reportage': 'Репортаж', 'sub.portraits': 'Портрети', 'tag.concert': 'Концерт',
      'svc.see': 'дивитися роботи →', 'c.more': 'Відео з концерту →',
      'nav.video': 'Відео', 'nav.concerts': 'Концерти', 'nav.reportage': 'Репортаж', 'nav.portraits': 'Портрети', 'nav.services': 'Послуги', 'nav.contact': 'Контакти',
      'hero.kicker': 'Львів · фото · відео · монтаж',
      'hero.title': 'Кожен момент —<br>історія',
      'hero.lead': 'Документальна зйомка подій і людей. Без постановки: кіношно, зрозуміло, гарно.',
      'cta.book': 'Замовити зйомку', 'cta.see': 'Дивитися роботи ↓',
      'about.label': 'Про мене',
      'about.text': 'Я знімаю те, що відбувається насправді: концерт, екскурсію, людину посеред міста. Не прошу «посміхнутися на камеру» — чекаю, поки момент станеться сам. Потім збираю з нього історію, яку зрозуміє навіть той, хто там не був.',
      'about.f1': 'концертів', 'about.f2': 'репортажі для «Далі сам»', 'about.f3': 'змонтованих роликів',
      'video.title': 'Відео', 'video.sub': 'Власні ідеї, монтаж і операторська робота. Позначки показують, що саме робила я.',
      'f.all': 'Усі', 'tag.idea': 'Ідея', 'tag.edit': 'Монтаж', 'tag.camera': 'Зйомка',
      'concerts.title': 'Концерти', 'concerts.sub': 'Сценічне світло, зала, що співає разом, і секунда перед стрибком. Кожен вечір — окрема історія.',
      'rep.title': 'Репортаж', 'rep.sub': 'Події як вони є: екскурсії для «Далі сам», вулиця, люди — і жодного «станьте рівно».',
      'por.title': 'Портрети і вулиця', 'por.sub': 'Особисті зйомки: місто, світло й характер людини.',
      'svc.title': 'Послуги', 'svc.sub': 'Ціна залежить від тривалості й формату — напишіть, і я порахую під вашу подію.',
      'svc.1t': 'Репортаж події', 'svc.1d': 'Екскурсії, заходи, відкриття. Фото, які розповідають, як усе було.',
      'svc.2t': 'Концертна зйомка', 'svc.2d': 'Фото та відео зі сцени й з зали, можна з коротким роликом після.',
      'svc.3t': 'Особиста фотосесія', 'svc.3d': 'Прогулянка містом без жорсткої постановки — ви, як є.',
      'svc.4t': 'Відео та монтаж', 'svc.4d': 'Від ідеї та зйомки до готового ролика для соцмереж — 9:16 і 16:9.',
      'svc.price': 'ціна за запитом',
      'ct.title': 'Є подія?<br><em>Розкажіть про неї.</em>', 'ct.sub': 'Відповідаю в Instagram і Telegram. Працюю у Львові, на виїзд — домовимось.',
      'foot.city': 'Львів',
      role: 'роль', photo: 'фото', video: 'відео', client: 'замовник', work: 'Робота',
      'c.blind8': 'Клубна сцена, неон і зала зблизька. Є фільм про цей вечір.',
      'c.vchp': 'Два гурти на одній сцені: клубне світло, графіті й зала зовсім поруч.',
      'c.epolets': 'Повний зал, світло, що б’є в об’єктив, і фронтмен на краю сцени.',
      'c.smuzi': 'Темна сцена й живі обличчя музикантів.',
      'c.viy': 'Камерний вечір: вишиванки, теплі гітари й обличчя слухачів.',
      'r.factory': 'Екскурсія на виробництво', 'r.factoryd': 'Школярі в цехах: лазер, метал і питання, на які дорослі відповідають серйозно.',
      'r.ruh': 'Екскурсія до ФК «Рух»', 'r.ruhd': 'Від роздягальні до поля і обіду — день дітей у футбольному клубі.',
      'p.street': 'Фотосесія в місті', 'p.streetd': 'Графіті, двори, осіннє світло.',
      'p.more': 'Портрети', 'p.mored': 'Люди і світло з різних зйомок.',
      'r.rally': 'Мітинг', 'r.rallyd': 'Плакати, натовп і люди, яким не байдуже.', 'r.rallydate': 'липень 2026',
      'r.lesson': 'Інтерактивний урок', 'r.lessond': 'Урок для «Далі сам»: діти, завдання й живий інтерес.',
      'p.candle': 'Портрет зі свічкою', 'p.candled': 'Ліс, сутінки й тепле світло свічки.',
      'p.garden': 'Історія у кадрах', 'p.gardend': 'Портрет у саду.',
      'p.dorm': 'Фотосесія в гуртожитку', 'p.dormd': 'Камерна зйомка в синьому світлі.',
      showall: 'Показати всі', close: 'Закрити'
    },
    en: {
      'nav.photo': 'Photo', 'door.photoK': 'Concerts · reportage · portraits', 'door.videoK': 'Idea · editing · camera',
      'sub.concerts': 'Concerts', 'sub.reportage': 'Reportage', 'sub.portraits': 'Portraits', 'tag.concert': 'Concert',
      'svc.see': 'see the work →', 'c.more': 'Concert video →',
      'nav.video': 'Video', 'nav.concerts': 'Concerts', 'nav.reportage': 'Reportage', 'nav.portraits': 'Portraits', 'nav.services': 'Services', 'nav.contact': 'Contact',
      'hero.kicker': 'Lviv · photo · video · editing',
      'hero.title': 'Every moment<br>is a story',
      'hero.lead': 'Documentary photo and video of events and people. Nothing staged: cinematic, clear, beautiful.',
      'cta.book': 'Book a shoot', 'cta.see': 'See the work ↓',
      'about.label': 'About',
      'about.text': 'I shoot what actually happens: a concert, a field trip, a person in the middle of the city. I don’t ask anyone to “smile for the camera” — I wait for the moment to happen on its own. Then I turn it into a story that makes sense even to those who weren’t there.',
      'about.f1': 'concerts', 'about.f2': 'reportages for “Dali sam”', 'about.f3': 'edited videos',
      'video.title': 'Video', 'video.sub': 'My own ideas, editing and camera work. Tags show what exactly I did.',
      'f.all': 'All', 'tag.idea': 'Idea', 'tag.edit': 'Editing', 'tag.camera': 'Camera',
      'concerts.title': 'Concerts', 'concerts.sub': 'Stage light, a crowd singing along, and the second before the jump. Every night is its own story.',
      'rep.title': 'Reportage', 'rep.sub': 'Events as they are: field trips for “Dali sam”, the street, people — and not a single “stand up straight”.',
      'por.title': 'Portraits & street', 'por.sub': 'Personal shoots: the city, the light and a person’s character.',
      'svc.title': 'Services', 'svc.sub': 'The price depends on length and format — message me and I’ll quote for your event.',
      'svc.1t': 'Event reportage', 'svc.1d': 'Field trips, events, openings. Photos that tell how it really went.',
      'svc.2t': 'Concert coverage', 'svc.2d': 'Photo and video from the stage and the crowd, with an optional short recap.',
      'svc.3t': 'Personal photo shoot', 'svc.3d': 'A walk through the city, no stiff posing — you as you are.',
      'svc.4t': 'Video & editing', 'svc.4d': 'From idea and filming to a finished social video — 9:16 and 16:9.',
      'svc.price': 'price on request',
      'ct.title': 'Got an event?<br><em>Tell me about it.</em>', 'ct.sub': 'I reply on Instagram and Telegram. Based in Lviv, happy to travel.',
      'foot.city': 'Lviv',
      role: 'role', photo: 'photo', video: 'video', client: 'client', work: 'Work',
      'c.blind8': 'A club stage, neon and the crowd up close. There is also a film about the night.',
      'c.vchp': 'Two bands on one stage: club light, graffiti and a crowd right up close.',
      'c.epolets': 'A packed hall, light hitting the lens, and the frontman on the edge of the stage.',
      'c.smuzi': 'A dark stage and the living faces of the musicians.',
      'c.viy': 'An intimate night: embroidered shirts, warm guitars and the faces of the audience.',
      'r.factory': 'Factory field trip', 'r.factoryd': 'Schoolkids in the workshops: lasers, metal and questions adults answer seriously.',
      'r.ruh': 'Field trip to FC Rukh', 'r.ruhd': 'From the locker room to the pitch and lunch — a kids’ day at a football club.',
      'p.street': 'City photo shoot', 'p.streetd': 'Graffiti, courtyards, autumn light.',
      'p.more': 'Portraits', 'p.mored': 'People and light from different shoots.',
      'r.rally': 'Rally', 'r.rallyd': 'Signs, the crowd and people who care.', 'r.rallydate': 'July 2026',
      'r.lesson': 'Interactive lesson', 'r.lessond': 'A lesson for “Dali sam”: kids, tasks and real curiosity.',
      'p.candle': 'Candle portrait', 'p.candled': 'Forest, dusk and warm candlelight.',
      'p.garden': 'A story in frames', 'p.gardend': 'A portrait in the garden.',
      'p.dorm': 'Dorm photo shoot', 'p.dormd': 'An intimate shoot in blue light.',
      showall: 'Show all', close: 'Close'
    }
  };
  let lang = localStorage.getItem('lang') || ((navigator.language || '').startsWith('uk') ? 'uk' : 'uk');
  const t = k => (T[lang][k] ?? T.uk[k] ?? k);

  /* ---------- дані розділів ---------- */
  const CASES = [
    { key: 'vchp', name: 'В чому проблема та ВІА Мозаїка', date: '17.11.2026', place: 'Котельня Ruin Bar', role: ['photo'], d: 'c.vchp' },
    { key: 'viy', name: 'ВІЙ', date: '28.11.2025', role: ['photo'], d: 'c.viy' },
    { key: 'smuzi', name: 'Grandma’s Smuzi', date: '09.11.2025', role: ['photo'], d: 'c.smuzi' },
    { key: 'epolets', name: 'Epolets', date: '28.10.2025', role: ['photo'], d: 'c.epolets' },
    { key: 'blind8', name: 'blind8', date: '20.09.2025', role: ['photo'], d: 'c.blind8' }
  ];
  const REPS = [
    { key: 'reportage', name: 'r.factory', date: '11.11.2026', role: ['photo'], client: '«Далі сам»', d: 'r.factoryd' },
    { key: 'fkruh', name: 'r.ruh', date: '17.11.2026', role: ['photo'], client: '«Далі сам»', d: 'r.ruhd' },
    { key: 'lesson', name: 'r.lesson', role: ['photo'], client: '«Далі сам»', d: 'r.lessond' },
    { key: 'rally', name: 'r.rally', date: 'r.rallydate', role: ['photo'], d: 'r.rallyd' }
  ];
  const PORS = [
    { key: 'lightroom', name: 'p.street', date: '20.10.2026', role: ['photo'], d: 'p.streetd' },
    { key: 'candle', name: 'p.candle', role: ['photo'], d: 'p.candled' },
    { key: 'garden', name: 'p.garden', role: ['photo'], d: 'p.gardend' },
    { key: 'dorm', name: 'p.dorm', role: ['photo'], d: 'p.dormd' }
  ].filter(c => (D.photos[c.key] || []).length);

  /* ---------- лайтбокс ---------- */
  const lb = $('#lb'), stage = $('#lbStage'), cap = $('#lbCap');
  let set = [], idx = 0;
  function show() {
    const it = set[idx];
    stage.innerHTML = '';
    if (it.type === 'video') {
      const v = el('video'); v.src = it.src; v.poster = it.poster; v.controls = true; v.autoplay = true; v.playsInline = true;
      stage.append(v);
    } else {
      const i = el('img'); i.src = it.src; i.alt = it.alt || ''; stage.append(i);
    }
    cap.textContent = (it.cap ? it.cap + ' · ' : '') + (idx + 1) + ' / ' + set.length;
    $('.lb-prev').hidden = $('.lb-next').hidden = set.length < 2;
  }
  function open(items, i) { set = items; idx = i; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-x').focus(); }
  function close() { lb.hidden = true; stage.innerHTML = ''; document.body.style.overflow = ''; }
  const step = d => { idx = (idx + d + set.length) % set.length; show(); };
  $('.lb-x').onclick = close; $('.lb-prev').onclick = () => step(-1); $('.lb-next').onclick = () => step(1);
  lb.addEventListener('click', e => { if (e.target === lb || e.target === stage) close(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });

  /* ---------- відео-галерея ---------- */
  const fmt = s => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const CN = {};
  const vname = v => CN[v.id] || `${t('work')} ${String(D.videos.indexOf(v) + 1).padStart(2, '0')}`;
  function renderVideos() {
    const g = $('#vgrid'); g.innerHTML = '';
    const items = D.videos.map((v, i) => ({ type: 'video', src: `video/${v.id}.mp4`, poster: `video/${v.id}.webp`, cap: vname(v) }));
    D.videos.forEach((v, i) => {
      const b = el('button', 'vcard rv'); b.type = 'button'; b.dataset.tags = v.tags.join(' ');
      b.style.setProperty('--ar', `${v.w}/${v.h}`);
      b.dataset.label = vname(v);
      b.setAttribute('aria-label', `${vname(v)}, ${fmt(v.dur)}`);
      b.innerHTML = `<img loading="lazy" src="video/${v.id}.webp" width="${v.w}" height="${v.h}" alt="">
        <span class="play" aria-hidden="true">▶</span>
        <span class="vmeta"><span class="tags">${v.tags.map(x => `<span>${t('tag.' + x)}</span>`).join('')}</span><span class="dur">${fmt(v.dur)}</span></span>`;
      // тихе прев'ю при наведенні
      let pv;
      b.addEventListener('mouseenter', () => {
        if (matchMedia('(hover:none)').matches) return;
        if (!pv) { pv = el('video', 'pv'); pv.src = `video/${v.id}.mp4#t=${Math.min(3, v.dur / 4)}`; pv.muted = true; pv.loop = true; pv.playsInline = true; pv.preload = 'none'; b.append(pv); }
        pv.play().then(() => b.classList.add('playing')).catch(() => {});
      });
      b.addEventListener('mouseleave', () => { if (pv) { pv.pause(); b.classList.remove('playing'); } });
      b.onclick = () => open(items, i);
      g.append(b);
    });
    applyFilter(curFilter);
  }
  let curFilter = 'all';
  function applyFilter(f) {
    curFilter = f;
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.filter === f));
    document.querySelectorAll('.vcard').forEach(c => c.classList.toggle('hide', f !== 'all' && !c.dataset.tags.split(' ').includes(f)));
  }
  document.querySelectorAll('.chip').forEach(c => c.onclick = () => { history.replaceState(null, '', c.dataset.filter === 'all' ? '#video' : '#video/' + c.dataset.filter); applyFilter(c.dataset.filter); });

  /* ---------- фото-кейси ---------- */
  function photoGrid(key, title) {
    const photos = D.photos[key] || [];
    const items = photos.map(p => ({ type: 'img', src: p.src, cap: title }));
    const grid = el('div', 'pgrid');
    photos.forEach((p, i) => {
      const b = el('button', 'ph rv'); b.type = 'button';
      const vert = p.h > p.w;
      if (vert) b.classList.add('v'); else if (i === 0) b.classList.add('big');
      b.dataset.label = `${title} · ${String(i + 1).padStart(2, '0')}`;
      b.innerHTML = `<img loading="lazy" src="${p.thumb}" width="${p.w}" height="${p.h}" alt="${title}">`;
      b.onclick = () => open(items, i);
      if (i >= SHOW) b.hidden = true;
      grid.append(b);
    });
    if (photos.length <= SHOW) return grid;
    const wrap = el('div');
    const more = el('button', 'mono showall'); more.type = 'button';
    more.textContent = `${t('showall')} (${photos.length})`;
    more.onclick = () => { grid.querySelectorAll('.ph[hidden]').forEach(e => { e.hidden = false; io.observe(e); }); more.remove(); };
    wrap.append(grid, more);
    return wrap;
  }
  const SHOW = 12;
  function renderCases(target, list, start) {
    const box = $(target); box.innerHTML = '';
    list.filter(c => (D.photos[c.key] || []).length).forEach((c, i) => {
      const title = c.name.includes('.') ? t(c.name) : c.name;
      const art = el('article', 'case');
      const info = el('div', 'case-info rv');
      info.innerHTML = `<span class="mono n">${String(start + i).padStart(2, '0')}</span><h3>${title}</h3>
        ${c.date ? `<span class="mono">${c.date.includes('.') && !/^\d/.test(c.date) ? t(c.date) : c.date}${c.place ? ' · ' + c.place : ''}</span>` : ''}
        ${c.client ? `<span class="mono">${t('client')}: ${c.client}</span>` : ''}
        <span class="mono">${t('role')}: ${c.role.map(t).join(' · ')}</span>
        <p>${t(c.d)}</p>${c.more ? `<a class="mono more" href="#video/concert">${t('c.more')}</a>` : ''}`;
      const body = el('div');
      if (c.film) {
        const f = el('div', 'film rv');
        f.innerHTML = `<video controls preload="none" playsinline poster="video/${c.film}.webp"><source src="video/${c.film}.mp4" type="video/mp4"></video>`;
        body.append(f);
      }
      if (c.clips) {
        const cl = el('div', 'clips rv');
        cl.innerHTML = c.clips.map(id => `<video muted loop playsinline autoplay preload="none" poster="video/${id}.webp" data-lazy="video/${id}.mp4"></video>`).join('');
        body.append(cl);
      }
      body.append(photoGrid(c.key, title));
      art.append(info, body); box.append(art);
    });
  }

  /* ---------- мова ---------- */
  function applyLang(l) {
    lang = l; localStorage.setItem('lang', l);
    document.documentElement.lang = l === 'en' ? 'en' : 'uk';
    document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
    document.querySelectorAll('[data-i18n-html]').forEach(e => e.innerHTML = t(e.dataset.i18nHtml));
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    document.title = l === 'en' ? 'sonya.olsh — photo & video, Lviv' : 'sonya.olsh — фото і відео, Львів';
    $('.lb-x').setAttribute('aria-label', t('close'));
    renderVideos();
    renderCases('#cases', CASES, 1);
    renderCases('#reps', REPS, 1);
    renderCases('#pors', PORS, 1);
    observe();
  }
  document.querySelectorAll('.lang button').forEach(b => b.onclick = () => applyLang(b.dataset.lang));

  /* ---------- поява при скролі + ліниве відео ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (v.dataset.lazy) { v.src = v.dataset.lazy; delete v.dataset.lazy; } v.play().catch(() => {}); }
    else v.pause();
  }), { rootMargin: '200px' });
  function observe() {
    document.querySelectorAll('.rv:not(.in)').forEach(e => io.observe(e));
    document.querySelectorAll('.clips video').forEach(v => vio.observe(v));
  }

  /* ---------- шапка ---------- */
  const top = $('.top');
  addEventListener('scroll', () => top.classList.toggle('solid', scrollY > 40), { passive: true });

  /* ---------- вкладки ---------- */
  const PAGES = ['home', 'photo', 'video', 'services', 'contact'];
  function route() {
    const [p, sub] = location.hash.replace(/^#\/?/, '').split('/');
    const page = PAGES.includes(p) ? p : 'home';
    document.querySelectorAll('.page').forEach(e => e.hidden = e.dataset.page !== page);
    document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === page));
    document.body.classList.toggle('inner', page !== 'home');
    if (page === 'photo') {
      const s = ['concerts', 'reportage', 'portraits'].includes(sub) ? sub : 'concerts';
      document.querySelectorAll('.subpage').forEach(e => e.hidden = e.dataset.subpage !== s);
      document.querySelectorAll('.subtabs a').forEach(a => a.setAttribute('aria-selected', a.dataset.sub === s));
    }
    if (page === 'video') applyFilter(['idea', 'edit', 'camera'].includes(sub) ? sub : 'all');
    slidesOn = page === 'home';
    scrollTo(0, 0);
    observe();
  }
  addEventListener('hashchange', route);

  /* слайд-шоу на головній */
  let slidesOn = true;
  const slides = [...document.querySelectorAll('.slides img')];
  if (slides.length > 1 && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    let si = 0;
    setInterval(() => { if (!slidesOn || document.hidden) return; slides[si].classList.remove('on'); si = (si + 1) % slides.length; slides[si].classList.add('on'); }, 5000);
  }

  applyLang(lang);
  route();
})();
