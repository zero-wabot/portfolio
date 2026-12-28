/* ZERO — portfolio interactions. Vanilla JS, no dependencies. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ work */
  var PROJECTS = [
    {
      n: '01', cat: 'creative', featured: true,
      title: 'Madad', nameAr: 'مِداد',
      en: 'Speak a word and watch it become wet ink that breathes with your voice. The word is sampled into thousands of particles that settle into Arabic letterforms, then stretch and swell with the sound of the room.',
      ar: 'تقول كلمة وتشوفها بتحول حبر سايل بيتنفس مع صوتك. الكلمة بتتقطّع لآلاف الجزيئات اللي بتستقر على شكل الحروف العربية، وبعدين تتمدد مع صوت الأوضة.',
      tags: ['Canvas 2D', 'Web Audio', 'Web Speech', 'Arabic type'],
      live: 'https://zero-wabot.github.io/madad/',
      code: 'https://github.com/zero-wabot/madad'
    },
    {
      n: '02', cat: 'product', featured: true,
      title: 'WaBot Pro', nameAr: 'واي بوت برو',
      en: 'A WhatsApp platform for small businesses: contacts, broadcasts, scheduled messages, orders, roles and an owner dashboard, all on one backend with a real database behind it.',
      ar: 'منصة واتساب للمحلات الصغيرة: جهات اتصال، رسايل جماعية، رسايل مجدولة، طلبات، صلاحيات، ولوحة تحكم للمالك — على باك اند واحد وقاعدة بيانات حقيقية.',
      tags: ['React', 'Express', 'Postgres', 'Drizzle', 'Baileys'],
      live: 'https://wabot-pro.onrender.com',
      code: 'https://github.com/dhs328171-crypto/wabot-pro-source'
    },
    {
      n: '03', cat: 'bots',
      title: 'ZERO Bot', nameAr: 'بوت زيرو',
      en: 'One command bot across Telegram and WhatsApp: around 990 commands behind button menus, a shop, ordering with owner notifications, roles and limits — and a model switcher over 25 free models.',
      ar: 'بوت أوامر واحد على تليجرام وواتساب: حوالي ٩٩٠ أمر ورا أزرار، ومتجر، وطلبات بتوصل للمالك، وصلاحيات وحدود — ومحوّل بين ٢٥ موديل مجاني.',
      tags: ['Telegram API', 'WhatsApp', 'Node', 'Multi-model'],
      note: { en: 'Telegram bot — ask for the handle', ar: 'بوت تليجرام — اطلب اليوزر' }
    },
    {
      n: '04', cat: 'creative',
      title: 'Tawsila', nameAr: 'توصيلة',
      en: 'A mobile-first arcade game about getting orders across Cairo traffic: three lanes, scooters, taxis and tuk-tuks, three hearts, a timer, a saved best score and a soundtrack built in Web Audio.',
      ar: 'لعبة أركيد للموبايل عن توصيل الطلبات وسط زحمة القاهرة: تلات حارات، سكوتر وتاكسي وتوك توك، تلات قلوب، عداد وقت، أفضل نتيجة محفوظة، وصوت مبني بـWeb Audio.',
      tags: ['Game loop', 'Canvas', 'Web Audio', 'Mobile-first'],
      live: 'https://zero-wabot.github.io/tawsila/',
      code: 'https://github.com/zero-wabot/tawsila'
    },
    {
      n: '05', cat: 'web',
      title: 'Jisr', nameAr: 'جِسر',
      en: 'An Arabic planner for studying in the US: pick a major, a state and a family income, and get real cost, expected aid, financing, monthly payment and the year the loan is paid off.',
      ar: 'مخطط عربي للدراسة في أمريكا: تختار التخصص والولاية ودخل الأسرة، وتطلع لك التكلفة الحقيقية والمساعدات المتوقعة والتمويل والقسط الشهري وسنة سداد القرض.',
      tags: ['React', 'API integration', 'Arabic RTL'],
      live: 'https://jisr.zero-wabot.workers.dev'
    },
    {
      n: '06', cat: 'web',
      title: 'Mudhakir', nameAr: 'مُذاكِر',
      en: 'An installable study app: photograph a lesson or paste its text, and get a summary, questions and a daily revision plan. Works offline, reads the page in the browser.',
      ar: 'تطبيق مذاكرة يتثبت على الموبايل: تصوّر الدرس أو تلزق نصه، وتطلع لك خلاصة وأسئلة وخطة مراجعة يومية. بيشتغل بدون نت وبيقرا الصفحة جوه المتصفح.',
      tags: ['PWA', 'Offline', 'OCR', 'Service worker'],
      live: 'https://zero-wabot.github.io/mudhakir/'
    },
    {
      n: '07', cat: 'web',
      title: 'Mr. Naqrashi', nameAr: 'مستر نقراشي',
      en: 'An Arabic programming course: twelve Python lessons explained line by line, a real editor running Python inside the page, XP that saves, and a certificate at the end.',
      ar: 'كورس برمجة بالعربي: ١٢ درس بايثون مشروحين سطر بسطر، ومحرر حقيقي بيشغّل بايثون جوه الصفحة، ونقاط خبرة بتتحفظ، وشهادة في الآخر.',
      tags: ['Python in the browser', 'Education', 'RTL'],
      live: 'https://zero-wabot.github.io/alnoqrashi/'
    },
    {
      n: '08', cat: 'bots',
      title: 'Inbox Sentinel', nameAr: 'حارس البريد',
      en: 'An agent that treats email as untrusted input: it spots sender spoofing and instructions hidden inside a message, refuses to follow them, and logs what it caught.',
      ar: 'أيجنت بيتعامل مع الإيميل كمدخل غير موثوق: بيكشف انتحال المرسل والتعليمات المخفية جوه الرسالة، ويرفض ينفذها، ويسجّل اللي لقاه.',
      tags: ['Security', 'Agents', 'Prompt injection'],
      live: 'https://inbox-sentinel.zero-wabot.workers.dev'
    },
    {
      n: '09', cat: 'bots',
      title: 'Kashif', nameAr: 'كاشف',
      en: 'A WhatsApp message checker for shop owners: paste the message you send customers, get a risk score out of 100 and the reasons — the sales hook for the WhatsApp platform.',
      ar: 'فاحص رسايل واتساب لأصحاب المحلات: تلزق الرسالة اللي بتبعتها للعملاء، وتطلع لك درجة خطورة من ١٠٠ والأسباب — وده مدخل البيع لمنصة واتساب.',
      tags: ['Rules engine', 'Arabic copy', 'Sales tool']
    },
    {
      n: '10', cat: 'bots',
      title: 'Dokkan', nameAr: 'دُكّان',
      en: 'An Egyptian-Arabic shop assistant: the owner pastes a product and price list, and the bot answers customers about price, availability, delivery and hours — and hands off instead of inventing a price.',
      ar: 'مساعد محل بالعربي المصري: صاحب المحل بيلزق قايمة المنتجات والأسعار، والبوت بيرد على العملاء في السعر والمتوفر والتوصيل والمواعيد — وبيسلّم لصاحب المحل بدل ما يخترع سعر.',
      tags: ['Egyptian Arabic', 'Retrieval', 'Handoff'],
      note: { en: 'Demo on request', ar: 'ديمو عند الطلب' }
    }
  ];

  var grid = document.getElementById('grid');
  var lang = 'en';

  function cardHTML(p) {
    var title = lang === 'ar'
      ? '<span class="ar">' + p.nameAr + '</span> <span class="lat">' + p.title + '</span>'
      : p.title + ' <span class="ar">' + p.nameAr + '</span>';
    var desc = lang === 'ar' ? p.ar : p.en;
    var links = '';
    if (p.live) links += '<a href="' + p.live + '" target="_blank" rel="noopener">' +
      (lang === 'ar' ? 'الموقع' : 'Live') + ' <span aria-hidden="true">↗</span></a>';
    if (p.code) links += '<a href="' + p.code + '" target="_blank" rel="noopener">' +
      (lang === 'ar' ? 'الكود' : 'Code') + ' <span aria-hidden="true">↗</span></a>';
    var note = p.note ? '<p class="card-note">' + (lang === 'ar' ? p.note.ar : p.note.en) + '</p>' : '';
    return '<article class="card reveal' + (p.featured ? ' featured' : '') + '" data-cat="' + p.cat + '">' +
      '<div class="card-art" aria-hidden="true"><span class="art-ar">' + p.nameAr + '</span></div>' +
      '<div class="card-top"><span class="card-num">' + p.n + '</span>' +
      '<span class="card-cat">' + catLabel(p.cat) + '</span></div>' +
      '<h3 class="card-title">' + title + '</h3>' +
      '<p class="card-desc">' + desc + '</p>' +
      '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      note +
      (links ? '<div class="card-links">' + links + '</div>' : '') +
      '</article>';
  }

  var CATS = {
    product: { en: 'Product', ar: 'منتج' },
    bots: { en: 'Bots & AI', ar: 'بوتات وذكاء' },
    web: { en: 'Web app', ar: 'تطبيق' },
    creative: { en: 'Creative', ar: 'إبداعي' }
  };
  function catLabel(c) { return CATS[c] ? CATS[c][lang] : c; }

  function renderGrid() {
    if (!grid) return;
    grid.innerHTML = PROJECTS.map(cardHTML).join('');
    observe(grid.querySelectorAll('.reveal'));
    applyFilter(currentFilter);
  }

  var currentFilter = 'all';
  function applyFilter(f) {
    currentFilter = f;
    Array.prototype.forEach.call(grid.querySelectorAll('.card'), function (c) {
      var show = f === 'all' || c.dataset.cat === f;
      c.style.display = show ? '' : 'none';
    });
  }

  var filters = document.getElementById('filters');
  if (filters) {
    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      Array.prototype.forEach.call(filters.querySelectorAll('.chip'), function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
      applyFilter(btn.dataset.filter);
    });
  }

  /* ------------------------------------------------------------------ i18n */
  function setLang(next) {
    lang = next;
    document.documentElement.lang = next === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    Array.prototype.forEach.call(document.querySelectorAll('[data-en][data-ar]'), function (el) {
      var v = el.getAttribute('data-' + next);
      if (v) el.textContent = v;
    });
    var on = document.querySelector('.lang-on'), off = document.querySelector('.lang-off');
    if (on && off) {
      on.textContent = next === 'ar' ? 'ع' : 'EN';
      off.textContent = next === 'ar' ? 'EN' : 'ع';
    }
    try { localStorage.setItem('zero-lang', next); } catch (err) {}
    renderGrid();
  }

  var langBtn = document.getElementById('lang');
  if (langBtn) langBtn.addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });

  /* ------------------------------------------------------------------ nav */
  var head = document.getElementById('head');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  function onScroll() {
    if (head) head.classList.toggle('stuck', window.scrollY > 24);
    var y = window.scrollY + 140;
    var links = nav ? nav.querySelectorAll('a[href^="#"]') : [];
    var activeId = '';
    Array.prototype.forEach.call(document.querySelectorAll('main section[id]'), function (s) {
      if (s.offsetTop <= y) activeId = s.id;
    });
    Array.prototype.forEach.call(links, function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --------------------------------------------------------------- reveal */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }
  function observe(nodes) {
    Array.prototype.forEach.call(nodes, function (n) {
      if (io) io.observe(n); else n.classList.add('in');
    });
  }
  observe(document.querySelectorAll('.reveal'));

  /* ------------------------------------------------------- card glow hover */
  document.addEventListener('pointermove', function (e) {
    var card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  }, { passive: true });

  /* -------------------------------------------------------------- marquee */
  var STACK = ['React', 'Next.js', 'TypeScript', 'Node', 'Express', 'PostgreSQL', 'Drizzle', 'MongoDB', 'Redis',
    'Tailwind', 'Canvas 2D', 'Web Audio', 'Baileys', 'Telegram API', 'Cloudflare Workers', 'Vercel', 'Render',
    'Docker', 'Git', 'Python'];
  var marquee = document.getElementById('marquee');
  if (marquee) {
    var row = STACK.map(function (s) { return '<span>' + s + '</span>'; }).join('');
    marquee.innerHTML = row + row;
  }

  /* ------------------------------------------------------------ ink canvas */
  var canvas = document.getElementById('ink');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initInk() {
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W, H, parts = [], mouse = { x: -9999, y: -9999 };

    function build() {
      var rect = canvas.getBoundingClientRect();
      W = Math.max(rect.width, 320);
      H = Math.max(rect.height, 320);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var off = document.createElement('canvas');
      off.width = W; off.height = H;
      var octx = off.getContext('2d');
      var wide = W > 900;
      var size = wide ? Math.min(W / 9.6, H / 3.2) : Math.min(W / 4.6, H / 3.4);
      octx.fillStyle = '#fff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = '700 ' + size + 'px Inter, system-ui, sans-serif';
      var rtl = document.documentElement.dir === 'rtl';
      octx.fillText('ZERO', wide ? (rtl ? W * 0.19 : W * 0.79) : W * 0.62, wide ? H * 0.58 : H * 0.72);

      var data = octx.getImageData(0, 0, W, H).data;
      var gap = W < 620 ? 5 : 4;
      parts = [];
      for (var y = 0; y < H; y += gap) {
        for (var x = 0; x < W; x += gap) {
          var a = data[(y * W + x) * 4 + 3];
          if (a > 130) {
            parts.push({
              x: x + (Math.random() - 0.5) * 40,
              y: y + (Math.random() - 0.5) * 40,
              tx: x, ty: y,
              vx: 0, vy: 0,
              s: Math.random() * 1.4 + 0.6
            });
          }
        }
      }
    }

    function frame() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(214,255,63,0.75)';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        var dx = p.tx - p.x, dy = p.ty - p.y;
        p.vx += dx * 0.028;
        p.vy += dy * 0.028;

        var mdx = p.x - mouse.x, mdy = p.y - mouse.y;
        var d2 = mdx * mdx + mdy * mdy;
        if (d2 < 9000 && d2 > 0.01) {
          var d = Math.sqrt(d2);
          var f = (1 - d / 95) * 2.6;
          p.vx += (mdx / d) * f;
          p.vy += (mdy / d) * f;
        }
        p.vx *= 0.86; p.vy *= 0.86;
        p.x += p.vx; p.y += p.vy;
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      raf = requestAnimationFrame(frame);
    }

    var raf = null;
    build();
    if (reduce) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(214,255,63,0.75)';
      for (var i = 0; i < parts.length; i++) ctx.fillRect(parts[i].tx, parts[i].ty, 1.6, 1.6);
    } else {
      frame();
    }

    window.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });

    window.addEventListener('pointerleave', function () { mouse.x = -9999; mouse.y = -9999; });

    var rt = null;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (raf) cancelAnimationFrame(raf);
        build();
        if (!reduce) frame();
      }, 220);
    });
  }
  initInk();

  /* ------------------------------------------------------------------ boot */
  var saved = null;
  try { saved = localStorage.getItem('zero-lang'); } catch (err) {}
  var qp = null;
  try { qp = new URLSearchParams(window.location.search).get('lang'); } catch (err) {}
  if (qp === 'ar' || qp === 'en') setLang(qp);
  else if (saved === 'ar') setLang('ar');
  else renderGrid();
})();
