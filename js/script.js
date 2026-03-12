const HERO = [
      {
        label: 'New Collection 2026', title: 'Sunglasses',
        desc: 'French know-how with high-technology lenses in order to never be taken by surprise when there is a sharp bright sunny turn in the road.',
        price: 115, orig: null, id: 0,
        img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&q=85&auto=format'
      },
      {
        label: 'Premium Leather', title: 'Leather Gloves',
        desc: 'Hand-stitched Italian leather crafted for the modern driver. Tactile precision meets enduring elegance in every detail.',
        price: 120, orig: 150, id: 3,
        img: 'https://images.unsplash.com/photo-1579566346927-c68383817a25?w=700&q=85&auto=format'
      },
      {
        label: 'Carry Everything', title: 'Black Duffle',
        desc: 'Engineered for long journeys. Full-grain leather exterior with a structured interior that keeps every essential in place.',
        price: 420, orig: null, id: 6,
        img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=85&auto=format'
      },
      {
        label: 'Everyday Essential', title: 'Wallet',
        desc: 'Slim silhouette, maximum capacity. Crafted from a single piece of premium cowhide with a signature Alpine finish.',
        price: 95, orig: null, id: 9,
        img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=700&q=85&auto=format'
      },
    ];

    const PRODS = [
      {
        id: 1, name: 'Black Leather Belt', cat: 'Fashion', price: 95, tag: null, emoji: '🪢',
        img: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=500&q=80',
        desc: 'Precision-cut cowhide with a brushed steel buckle. Adjustable, timeless, essential.',
        specs: [['Material', 'Full-grain cowhide'], ['Buckle', 'Stainless steel'], ['Width', '35 mm'], ['Sizes', 'S / M / L / XL']]
      },
      {
        id: 2, name: 'Smartphone Case', cat: 'Every day', price: 55, tag: 'New', emoji: '📱',
        img: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=500&q=80',
        desc: 'Ultra-thin leather case compatible with all modern smartphones. Protects without adding any bulk.',
        specs: [['Material', 'Nappa leather'], ['Compatibility', 'Universal slim'], ['Color', 'Midnight black'], ['Closure', 'Magnetic snap']]
      },
      {
        id: 3, name: 'Leather Gloves', cat: 'Fashion', price: 120, tag: null, emoji: '🧤',
        img: 'https://images.unsplash.com/photo-1579566346927-c68383817a25?w=500&q=80',
        desc: 'Hand-stitched Italian leather crafted for the modern driver. Tactile precision meets enduring elegance.',
        specs: [['Material', 'Italian nappa'], ['Lining', 'Cashmere'], ['Sizes', 'S / M / L'], ['Origin', 'Italy']]
      },
      {
        id: 4, name: 'Flash Drive', cat: 'Every day', price: 15, tag: 'Sale', emoji: '💾',
        img: 'https://images.unsplash.com/photo-1618520045441-c29b41a5b6fd?w=500&q=80',
        desc: '128 GB enclosed in a CNC-milled aluminium shell. Plug and store in perfect form.',
        specs: [['Capacity', '128 GB'], ['Interface', 'USB-C / USB-A'], ['Material', 'Anodised aluminium'], ['Speed', '520 MB/s']]
      },
      {
        id: 5, name: 'Black Courrier Bag', cat: 'Fashion', price: 395, tag: null, emoji: '👜',
        img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80',
        desc: 'A structured single-strap bag built for the city. Padded back panel and concealed pockets.',
        specs: [['Material', 'Full-grain leather'], ['Strap', 'Adjustable 60–120 cm'], ['Laptop', 'Up to 13"'], ['Volume', '8 L']]
      },
      {
        id: 6, name: 'Black Duffle', cat: 'Fashion', price: 420, tag: 'New', emoji: '🎒',
        img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80',
        desc: 'Engineered for long journeys. Full-grain leather exterior with a structured interior that keeps every essential in place.',
        specs: [['Material', 'Full-grain leather'], ['Volume', '40 L'], ['Handle', 'Padded leather'], ['Wheels', 'Carry only']]
      },
      {
        id: 7, name: 'Laptop Holster', cat: 'Every day', price: 195, tag: null, emoji: '💼',
        img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80',
        desc: 'A minimal sleeve for up to 16" laptops. Wool felt interior protects against impact and scratches.',
        specs: [['Material', 'Pebbled leather'], ['Interior', 'Wool felt'], ['Laptop', 'Up to 16"'], ['Closure', 'YKK zip']]
      },
      {
        id: 8, name: 'Black Workbag', cat: 'Fashion', price: 395, tag: null, emoji: '🗂️',
        img: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&q=80',
        desc: 'The office-to-evening bag. Two compartments, a key clip, and enough structure to stand alone.',
        specs: [['Material', 'Saffiano leather'], ['Compartments', '2 main + 4 pockets'], ['Laptop', 'Up to 15.6"'], ['Handles', 'Dual leather']]
      },
      {
        id: 9, name: 'Wallet', cat: 'Every day', price: 95, tag: null, emoji: '👛',
        img: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&q=80',
        desc: 'Slim silhouette, maximum capacity. Crafted from a single piece of premium cowhide.',
        specs: [['Material', 'Cowhide'], ['Cards', 'Up to 8'], ['Notes', 'Full-length'], ['RFID', 'Protected']]
      },
    ];

    // STATE
    let cart = [], wish = [], curF = 'all', curS = 'default', hIdx = 0, hTimer = null, mId = null, mQty = 1, sOpen = false, mOpen = false;

    // ── HERO ──────────────────────────────────────────
    function buildHero() {
      const C = document.getElementById('hSlides'), D = document.getElementById('hDots');
      C.innerHTML = ''; D.innerHTML = '';
      document.getElementById('sTot').textContent = String(HERO.length).padStart(2, '0');
      HERO.forEach((s, i) => {
        const el = document.createElement('div');
        el.className = 'hSlide' + (i === 0 ? ' active' : '');
        el.innerHTML = `
      <div class="hTxt">
        <p class="hLbl a1">${s.label}</p>
        <h1 class="hTitle a2">${s.title}</h1>
        <p class="hDesc a3">${s.desc}</p>
        <div class="hPrRow a3">
          <span class="hPr">${s.price} €</span>
          ${s.orig ? `<span class="hOrigPr">${s.orig} €</span>` : ''}
        </div>
        <div class="hActs a4">
          <button class="btnP" onclick="heroAdd(${i})">Buy ${s.price} €</button>
          <button class="btnO" onclick="scrollColl()">View All</button>
          <button class="btnW ${wish.includes(s.id) ? 'on' : ''}" id="hw${i}" onclick="heroWish(${i})">
            ${wish.includes(s.id) ? '♥' : '♡'}
          </button>
        </div>
      </div>
      <div class="hImg aI">
        <img src="${s.img}" alt="${s.title}" loading="${i === 0 ? 'eager' : 'lazy'}">
      </div>`;
        C.appendChild(el);
        const dot = document.createElement('button');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goSlide(i);
        D.appendChild(dot);
      });
      updCtr(); startAuto();
    }

    // #2 Comment ADDED just to test git history (LOG)

    function goSlide(n) {
      document.querySelectorAll('.hSlide')[hIdx].classList.remove('active');
      document.querySelectorAll('.dot')[hIdx].classList.remove('active');
      hIdx = (n + HERO.length) % HERO.length;
      document.querySelectorAll('.hSlide')[hIdx].classList.add('active');
      document.querySelectorAll('.dot')[hIdx].classList.add('active');
      updCtr();
    }
    function updCtr() {
      document.getElementById('sNum').textContent = String(hIdx + 1).padStart(2, '0');
      document.getElementById('cFill').style.width = ((hIdx + 1) / HERO.length * 100) + '%';
    }
    function startAuto() { clearInterval(hTimer); hTimer = setInterval(() => goSlide(hIdx + 1), 5000); }
    document.getElementById('hNext').onclick = () => { goSlide(hIdx + 1); startAuto() };
    document.getElementById('hPrev').onclick = () => { goSlide(hIdx - 1); startAuto() };

    function heroAdd(i) {
      const s = HERO[i];
      const p = PRODS.find(x => x.id === s.id) || { id: s.id, name: s.title, cat: '', price: s.price, emoji: '🕶️', img: s.img };
      addCart(p);
    }
    function heroWish(i) {
      const s = HERO[i];
      const p = PRODS.find(x => x.id === s.id) || { id: s.id, name: s.title, cat: '', price: s.price, emoji: '🕶️', img: s.img };
      togWish(p);
      const b = document.getElementById('hw' + i);
      if (b) { b.classList.toggle('on', wish.includes(s.id)); b.textContent = wish.includes(s.id) ? '♥' : '♡'; }
    }
    function scrollColl() { document.getElementById('coll').scrollIntoView({ behavior: 'smooth' }); }

    // ── PRODUCTS ─────────────────────────────────────
    function getList() {
      let l = [...PRODS];
      if (curF !== 'all') l = l.filter(p => p.cat === curF);
      const q = document.getElementById('sInp').value.trim().toLowerCase();
      if (q) l = l.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
      if (curS === 'price-asc') l.sort((a, b) => a.price - b.price);
      else if (curS === 'price-desc') l.sort((a, b) => b.price - a.price);
      else if (curS === 'name') l.sort((a, b) => a.name.localeCompare(b.name));
      return l;
    }

    function renderProds() {
      const g = document.getElementById('pGrid'), l = getList();
      if (!l.length) { g.innerHTML = '<div class="emptyState"><p>No products found.</p></div>'; return; }
      g.innerHTML = l.map(p => `
    <div class="pCard" data-id="${p.id}">
      ${p.tag ? `<span class="cTag">${p.tag}</span>` : ''}
      <button class="cWishIco ${wish.includes(p.id) ? 'on' : ''}"
        onclick="togWish(PRODS.find(x=>x.id===${p.id}),event)">
        ${wish.includes(p.id) ? '♥' : '♡'}
      </button>
      <div class="cImgWrap">
        <div class="cThumb">
          <img src="${p.img}" alt="${p.name}" loading="lazy"
            onerror="this.parentNode.innerHTML='<span style=font-size:52px;line-height:1>${p.emoji}</span>'">
        </div>
      </div>
      <div class="cBody">
        <div class="cName">${p.name}</div>
        <div class="cRow"><span class="cCat">${p.cat}</span><span class="cPrice">${p.price} €</span></div>
      </div>
      <div class="cOvl">
        <button class="cBtn cBtnAdd" onclick="addCart(PRODS.find(x=>x.id===${p.id}),event)">Add to Cart</button>
        <button class="cBtn cBtnView" onclick="openModal(${p.id},event)">View Details</button>
      </div>
    </div>`).join('');
      const obs = new IntersectionObserver(es => {
        es.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('vis'), i * 70); obs.unobserve(e.target); } });
      }, { threshold: .08 });
      g.querySelectorAll('.pCard').forEach(c => obs.observe(c));
    }

    document.getElementById('fBar').addEventListener('click', e => {
      if (!e.target.matches('.fBtn')) return;
      document.querySelectorAll('.fBtn').forEach(b => b.classList.remove('on'));
      e.target.classList.add('on'); curF = e.target.dataset.f; renderProds();
    });
    document.getElementById('srtSel').addEventListener('change', e => { curS = e.target.value; renderProds(); });

    // ── CART ─────────────────────────────────────────
    function addCart(p, e, qty = 1) {
      if (e) e.stopPropagation(); if (!p) return;
      const ex = cart.find(i => i.id === p.id);
      if (ex) ex.qty += qty; else cart.push({ ...p, qty });
      updCart(); toast(`${p.name} added to cart`); pulse('cCnt');
    }
    function rmCart(id) { const i = cart.findIndex(x => x.id === id); if (i > -1) cart.splice(i, 1); updCart(); }
    function chgQty(id, d) { const i = cart.find(x => x.id === id); if (!i) return; i.qty += d; if (i.qty < 1) rmCart(id); else updCart(); }

    function updCart() {
      const tot = cart.reduce((s, i) => s + i.price * i.qty, 0), cnt = cart.reduce((s, i) => s + i.qty, 0);
      document.getElementById('cCnt').textContent = cnt;
      document.getElementById('cSub').textContent = tot + ' €';
      document.getElementById('cTot').textContent = tot + ' €';
      const el = document.getElementById('cDItems');
      if (!cart.length) { el.innerHTML = '<div class="cEmp"><div class="cEmpIco">🛒</div>Your cart is empty.<br><small>Add something beautiful.</small></div>'; return; }
      el.innerHTML = cart.map(it => `
    <div class="cItem">
      <div class="cItemImg"><img src="${it.img}" alt="${it.name}" onerror="this.parentNode.innerHTML='<span style=font-size:28px>${it.emoji || '📦'}</span>'"></div>
      <div class="cItemInfo">
        <div class="cItemName">${it.name}</div>
        <div class="cItemSub">${it.cat} · ${it.price} €</div>
        <div class="cItemQty">
          <button class="cqBtn" onclick="chgQty(${it.id},-1)">−</button>
          <span class="cqVal">${it.qty}</span>
          <button class="cqBtn" onclick="chgQty(${it.id},1)">+</button>
        </div>
      </div>
      <span class="cItemPr">${it.price * it.qty} €</span>
      <button class="cItemRm" onclick="rmCart(${it.id})">×</button>
    </div>`).join('');
    }

    function openCart() { document.getElementById('cOvl').classList.add('open'); document.getElementById('cDrw').classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeCart() { document.getElementById('cOvl').classList.remove('open'); document.getElementById('cDrw').classList.remove('open'); document.body.style.overflow = ''; }

    document.getElementById('cBtn').onclick = openCart;
    document.getElementById('cDClose').onclick = closeCart;
    document.getElementById('cCont').onclick = closeCart;
    document.getElementById('cOvl').onclick = e => { if (!document.getElementById('cDrw').contains(e.target) && !document.getElementById('wDrw').contains(e.target)) closeCart(); };
    document.getElementById('chkBtn').onclick = () => toast('Checkout coming soon!');

    // ── WISHLIST ─────────────────────────────────────
    function togWish(p, e) {
      if (e) e.stopPropagation(); if (!p) return;
      const i = wish.indexOf(p.id);
      if (i > -1) { wish.splice(i, 1); toast(`${p.name} removed from wishlist`); }
      else { wish.push(p.id); toast(`${p.name} added to wishlist`); pulse('wCnt'); }
      updWish(); renderProds();
    }
    function updWish() {
      const cnt = wish.length, b = document.getElementById('wCnt');
      b.textContent = cnt; b.style.display = cnt ? 'inline-flex' : 'none';
      const el = document.getElementById('wItems');
      if (!wish.length) { el.innerHTML = '<p class="wEmp">Your wishlist is empty.</p>'; return; }
      const items = PRODS.filter(p => wish.includes(p.id));
      el.innerHTML = items.map(p => `
    <div class="wItem">
      <div class="wItemImg"><img src="${p.img}" alt="${p.name}" onerror="this.parentNode.innerHTML='<span style=font-size:24px>${p.emoji}</span>'"></div>
      <div class="wItemInfo">
        <div class="wItemName">${p.name}</div>
        <div class="wItemPr">${p.price} €</div>
        <button class="wItemAdd" onclick="addCart(PRODS.find(x=>x.id===${p.id}))">Add to Cart</button>
      </div>
      <button class="cItemRm" onclick="togWish(PRODS.find(x=>x.id===${p.id}))">×</button>
    </div>`).join('');
    }
    function openWish() { document.getElementById('wDrw').classList.add('open'); document.getElementById('cOvl').classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeWish() { document.getElementById('wDrw').classList.remove('open'); document.getElementById('cOvl').classList.remove('open'); document.body.style.overflow = ''; }
    document.getElementById('wBtn').onclick = openWish;
    document.getElementById('wClose').onclick = closeWish;

    // ── MODAL ─────────────────────────────────────────
    function openModal(id, e) {
      if (e) e.stopPropagation();
      const p = PRODS.find(x => x.id === id); if (!p) return;
      mId = id; mQty = 1;
      document.getElementById('mImg').src = p.img;
      document.getElementById('mImg').onerror = function () { this.parentNode.innerHTML = '<span style="font-size:72px">' + p.emoji + '</span>'; };
      document.getElementById('mCat').textContent = p.cat;
      document.getElementById('mName').textContent = p.name;
      document.getElementById('mPrice').textContent = p.price + ' €';
      document.getElementById('mDesc').textContent = p.desc;
      document.getElementById('qDisp').textContent = 1;
      document.getElementById('mSpecs').innerHTML = p.specs.map(([k, v]) => `
    <div class="mSpec"><span class="mSpecK">${k}</span><span class="mSpecV">${v}</span></div>`).join('');
      const wb = document.getElementById('mWish');
      wb.textContent = wish.includes(id) ? '♥' : '♡'; wb.classList.toggle('on', wish.includes(id));
      document.getElementById('mOvl').classList.add('open');
      document.getElementById('modal').classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeModal() { document.getElementById('mOvl').classList.remove('open'); document.getElementById('modal').classList.remove('open'); document.body.style.overflow = ''; }
    document.getElementById('mClose').onclick = closeModal;
    document.getElementById('mOvl').onclick = closeModal;
    document.getElementById('qMin').onclick = () => { if (mQty > 1) { mQty--; document.getElementById('qDisp').textContent = mQty; } };
    document.getElementById('qPlus').onclick = () => { mQty++; document.getElementById('qDisp').textContent = mQty; };
    document.getElementById('mAdd').onclick = () => { const p = PRODS.find(x => x.id === mId); if (p) { addCart(p, null, mQty); closeModal(); openCart(); } };
    document.getElementById('mWish').onclick = () => {
      const p = PRODS.find(x => x.id === mId); if (!p) return;
      togWish(p);
      const wb = document.getElementById('mWish');
      wb.textContent = wish.includes(p.id) ? '♥' : '♡'; wb.classList.toggle('on', wish.includes(p.id));
    };

    // ── SEARCH ───────────────────────────────────────
    document.getElementById('sTgl').onclick = () => {
      sOpen = !sOpen;
      document.getElementById('sBar').classList.toggle('open', sOpen);
      if (sOpen) setTimeout(() => document.getElementById('sInp').focus(), 320);
      else { document.getElementById('sInp').value = ''; renderProds(); }
    };
    document.getElementById('sInp').addEventListener('input', () => {
      renderProds();
      document.getElementById('coll').scrollIntoView({ behavior: 'smooth' });
    });

    // ── HAMBURGER ─────────────────────────────────────
    document.getElementById('hbg').onclick = () => {
      mOpen = !mOpen;
      document.getElementById('hbg').classList.toggle('open', mOpen);
      document.getElementById('mMenu').classList.toggle('open', mOpen);
    };

    // ── KEYBOARD ──────────────────────────────────────
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal(); closeCart(); closeWish();
        if (sOpen) { sOpen = false; document.getElementById('sBar').classList.remove('open'); }
        if (mOpen) { mOpen = false; document.getElementById('hbg').classList.remove('open'); document.getElementById('mMenu').classList.remove('open'); }
      }
    });

    // ── NAV SCROLL ────────────────────────────────────
    window.addEventListener('scroll', () => document.getElementById('nav').classList.toggle('scrolled', scrollY > 50));

    // ── HELPERS ───────────────────────────────────────
    function pulse(id) { const e = document.getElementById(id); e.classList.add('pulse'); setTimeout(() => e.classList.remove('pulse'), 400); }
    let toastT;
    function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2500); }

    // ── INIT ──────────────────────────────────────────
    buildHero(); renderProds(); updCart(); updWish();






































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































    let a = 2;