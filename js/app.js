(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
  });

  const PACKS = {
    50:{qty:50,price:10}, 100:{qty:100,price:20},
    250:{qty:250,price:35}, 500:{qty:500,price:65},
    1000:{qty:1000,price:115}
  };
  const KEY = 'ets-drops-cart-v1';
  const euro = n => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);
  const load = () => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || '{}');
      return Object.fromEntries(Object.entries(value).filter(([id,q]) =>
        PACKS[id] && Number.isInteger(q) && q > 0 && q <= 20));
    } catch { return {}; }
  };
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* panier gardé en mémoire */ }
  };
  let cart = load();
  const toast = message => {
    const el = document.querySelector('.toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  document.querySelectorAll('[data-pack]').forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.pack;
    if (!PACKS[id]) return;
    if ((cart[id] || 0) >= 20) return toast('Limite de 20 unités par pack atteinte.');
    cart[id] = (cart[id] || 0) + 1;
    save();
    toast('Pack ajouté au panier.');
  }));

  const lines = document.getElementById('cart-lines');
  const totalNode = document.getElementById('cart-total');
  const feedback = document.getElementById('form-feedback');
  const form = document.getElementById('drops-order');

  const renderCart = () => {
    if (!lines || !totalNode) return;
    const ids = Object.keys(cart);
    if (!ids.length) {
      lines.innerHTML = '<p class="calc-footnote">Ton panier est vide. <a href="packs.html">Découvrir les packs</a>.</p>';
      totalNode.textContent = euro(0);
      if (form) form.querySelector('button[type="submit"]').disabled = true;
      return;
    }
    lines.innerHTML = ids.map(id => {
      const pack = PACKS[id], quantity = cart[id];
      return `<div class="cart-line cart-line-managed">
        <div><b>${pack.qty.toLocaleString('fr-FR')} caisses</b><small>${euro(pack.price)} / pack</small>
          <div class="cart-controls" aria-label="Quantité du pack ${pack.qty}">
            <button type="button" data-cart-action="decrease" data-pack-id="${id}" aria-label="Retirer une unité">−</button>
            <span>${quantity}</span>
            <button type="button" data-cart-action="increase" data-pack-id="${id}" aria-label="Ajouter une unité" ${quantity >= 20 ? 'disabled' : ''}>+</button>
            <button type="button" class="cart-remove" data-cart-action="remove" data-pack-id="${id}">Supprimer</button>
          </div>
        </div>
        <strong>${euro(pack.price * quantity)}</strong>
      </div>`;
    }).join('');
    const total = ids.reduce((sum,id) => sum + PACKS[id].price * cart[id], 0);
    totalNode.textContent = euro(total);
    if (form) form.querySelector('button[type="submit"]').disabled = false;
  };

  if (lines) {
    lines.addEventListener('click', event => {
      const button = event.target.closest('[data-cart-action]');
      if (!button) return;
      const id = button.dataset.packId;
      if (!PACKS[id] || !cart[id]) return;
      if (button.dataset.cartAction === 'increase') cart[id] = Math.min(20, cart[id] + 1);
      if (button.dataset.cartAction === 'decrease') cart[id] -= 1;
      if (button.dataset.cartAction === 'remove' || cart[id] <= 0) delete cart[id];
      save();
      renderCart();
    });
    renderCart();
  }

  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const ids = Object.keys(cart);
    if (!ids.length) {
      if (feedback) feedback.textContent = 'Ton panier est vide. Ajoute un pack avant de continuer.';
      return;
    }
    const method = document.getElementById('contact-method').value;
    const contact = document.getElementById('contact-value').value.trim();
    if (!contact) {
      document.getElementById('contact-value').focus();
      return;
    }
    const message = document.getElementById('customer-message').value.trim();
    const total = ids.reduce((sum,id) => sum + PACKS[id].price * cart[id], 0);
    const body = [
      'Bonjour Shynsai, je souhaite commander :',
      ...ids.map(id => `- ${PACKS[id].qty} caisses × ${cart[id]} : ${euro(PACKS[id].price * cart[id])}`),
      `Total : ${euro(total)}`,
      `Contact (${method}) : ${contact}`,
      `Message : ${message || 'Aucun'}`
    ].join('\n');
    if (feedback) feedback.textContent = 'Ton application e-mail va s’ouvrir. La demande reste à confirmer avec Shynsai.';
    window.location.href = 'mailto:evanthpro1@gmail.com?subject=' +
      encodeURIComponent('Demande de commande Shynsai DROPS') + '&body=' + encodeURIComponent(body);
  });
})();
