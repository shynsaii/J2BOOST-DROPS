(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
  });
  const PACKS = {50:{qty:50,price:10},100:{qty:100,price:20},250:{qty:250,price:35},500:{qty:500,price:65},1000:{qty:1000,price:115}};
  const KEY = 'ets-drops-cart-v1';
  const euro = n => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);
  const load = () => { try { const v=JSON.parse(localStorage.getItem(KEY)||'{}'); return Object.fromEntries(Object.entries(v).filter(([k,q])=>PACKS[k]&&Number.isInteger(q)&&q>0&&q<=20)); } catch { return {}; } };
  const save = c => { try { localStorage.setItem(KEY,JSON.stringify(c)); } catch { /* stockage indisponible : panier conservé en mémoire */ } };
  let cart = load();
  const toast = msg => { const el=document.querySelector('.toast'); if(!el)return; el.textContent=msg; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2200); };
  document.querySelectorAll('[data-pack]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.pack;cart[id]=Math.min(20,(cart[id]||0)+1);save(cart);toast('Pack ajouté au panier.');}));
  const lines=document.getElementById('cart-lines');
  if(lines){
    const ids=Object.keys(cart);
    lines.innerHTML=ids.length?ids.map(id=>`<div class="cart-line"><span>${PACKS[id].qty.toLocaleString('fr-FR')} caisses × ${cart[id]}</span><span>${euro(PACKS[id].price*cart[id])}</span></div>`).join(''):'<p class="calc-footnote">Ton panier est vide. <a href="packs.html">Découvrir les packs</a>.</p>';
    const total=ids.reduce((s,id)=>s+PACKS[id].price*cart[id],0);
    document.getElementById('cart-total').textContent=euro(total);
    const form=document.getElementById('drops-order');
    if(form) form.addEventListener('submit',e=>{
      e.preventDefault(); if(!ids.length){document.getElementById('form-feedback').textContent='Ton panier est vide. Ajoute un pack avant de continuer.';return;}
      const method=document.getElementById('contact-method').value;
      const contact=document.getElementById('contact-value').value.trim();
      if(!contact){document.getElementById('contact-value').focus();return;}
      const message=document.getElementById('customer-message').value.trim();
      const body=encodeURIComponent('Bonjour ETS, je souhaite commander :\n'+ids.map(id=>`- ${PACKS[id].qty} caisses × ${cart[id]} : ${euro(PACKS[id].price*cart[id])}`).join('\n')+'\nTotal : '+euro(total)+'\nContact ('+method+') : '+contact+'\nMessage : '+(message||'Aucun'));
      window.location.href='mailto:evanthpro1@gmail.com?subject='+encodeURIComponent('Demande de commande ETS DROPS')+'&body='+body;
      document.getElementById('form-feedback').textContent='Ton application e-mail va s’ouvrir avec le récapitulatif. La commande reste à confirmer avec ETS.';
    });
  }
})();