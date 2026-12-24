(() => {
  const ranks = [
    {name:'Platine I',code:'P1',base:5499,step:125},
    {name:'Platine II',code:'P2',base:4999,step:125},
    {name:'Platine III',code:'P3',base:4499,step:125},
    {name:'Diamant I',code:'D1',base:3999,step:125},
    {name:'Diamant II',code:'D2',base:3499,step:125},
    {name:'Diamant III',code:'D3',base:2999,step:125},
    {name:'Champion I',code:'C1',base:2499,values:[2499,2299,2099,1899]},
    {name:'Champion II',code:'C2',base:1699,values:[1699,1649,1599,1549]},
    {name:'Champion III',code:'C3',base:1499,values:[1499,1249,999,749]},
    {name:'Grand Champion I',code:'GC1',base:0,values:[0],goalOnly:true}
  ];
  const euro=c=>new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(c/100);
  const pos=(r,d)=>r*4+(d-1);
  const value=(r,d)=>{
    const rank=ranks[r];
    if(rank.values)return rank.values[d-1];
    return rank.base-(d-1)*rank.step;
  };
  const $=id=>document.getElementById(id);
  const startRank=$('start-rank'),startDiv=$('start-div'),targetRank=$('target-rank'),targetDiv=$('target-div');
  if(!startRank)return;
  const rankOptions=(goal)=>ranks.map((r,i)=>({r,i})).filter(x=>goal||!x.r.goalOnly);
  const fill=(select,options,selected)=>{select.innerHTML=options.map(x=>`<option value="${x.i}">${x.r.name}</option>`).join('');if(selected!==undefined)select.value=String(selected);};
  const fillDiv=(select,max,selected=1)=>{select.innerHTML=Array.from({length:max},(_,i)=>`<option value="${i+1}">Division ${i+1}</option>`).join('');select.value=String(Math.min(max,selected));};
  fill(startRank,rankOptions(false),0);fill(targetRank,rankOptions(true),9);fillDiv(startDiv,4,1);fillDiv(targetDiv,1,1);
  const sync=()=>{fillDiv(targetDiv,ranks[Number(targetRank.value)].goalOnly?1:4,Number(targetDiv.value)||1);calculate();};
  const calculate=()=>{
    const sr=Number(startRank.value),sd=Number(startDiv.value),tr=Number(targetRank.value),td=Number(targetDiv.value);
    const valid=pos(tr,td)>pos(sr,sd);
    $('calc-error').hidden=valid;$('calc-error').textContent=valid?'':'Ton objectif doit être supérieur à ton rang actuel.';
    const price=value(sr,sd)-value(tr,td);
    $('price-value').textContent=valid?euro(price):'—';
    $('division-count').textContent=valid?(pos(tr,td)-pos(sr,sd))+' divisions':'—';
    $('start-summary').textContent=ranks[sr].name+' · Div. '+sd;
    $('target-summary').textContent=ranks[tr].name+' · Div. '+td;
    $('price-note').textContent=valid?(ranks[tr].goalOnly?'Titre GC1 et 10 victoires inclus automatiquement.':'Tarif calculé selon les divisions restantes.'):'Choisis un objectif plus élevé pour obtenir ton devis.';
    $('order-boost').disabled=!valid||price<=0||!$('reward-confirm').checked;
    window.ETSBoost={getConfig:()=>({start:{rank:ranks[sr].name,division:sd},target:{rank:ranks[tr].name,division:td},divisions:pos(tr,td)-pos(sr,sd),priceCents:price,gcTitleIncluded:ranks[tr].goalOnly})};
  };
  startRank.addEventListener('change',calculate);startDiv.addEventListener('change',calculate);targetRank.addEventListener('change',sync);targetDiv.addEventListener('change',calculate);
  $('reward-confirm').addEventListener('change',calculate);
  $('order-boost').addEventListener('click',()=>{
    const c=window.ETSBoost.getConfig();
    const subject='Demande de boosting Shynsai — '+c.start.rank+' Div. '+c.start.division+' vers '+c.target.rank+' Div. '+c.target.division;
    const body='Bonjour Shynsai,\n\nJe souhaite demander ce boosting :\nDépart : '+c.start.rank+' Division '+c.start.division+'\nObjectif : '+c.target.rank+' Division '+c.target.division+'\nProgression : '+c.divisions+' divisions\nPrix estimé : '+euro(c.priceCents)+'\nTitre GC et 10 victoires inclus : '+(c.gcTitleIncluded?'Oui':'Non')+'\n10 victoires de récompense au rang actuel déjà effectuées : Oui\n\nMerci de me confirmer les disponibilités et les modalités.';
    window.location.href='mailto:evanthpro1@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
  calculate();
})();