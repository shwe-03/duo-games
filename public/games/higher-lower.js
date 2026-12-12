// Higher or Lower (co-op): take turns calling the next card. Three lives for the team. How far can you get?
const RK=['A',2,3,4,5,6,7,8,9,10,'J','Q','K'],
hlc=n=>`<div style="display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:104px;height:146px;border:2px solid var(--ln);border-radius:14px;background:var(--card);font-size:42px;color:${n>=13&&n<39?'#e5484d':'inherit'}"><b>${RK[n%13]}</b><span>${'♠♥♦♣'[n/13|0]}</span></div>`;
reg({n:'Higher or Lower',e:'🃏',init:()=>({d:sh([...Array(52).keys()]),i:0,lv:3,sc:0,t:0,last:null,w:null}),
 v:(s,c)=>`<p class=m>Is the next card higher or lower? (Aces are low, ties count as right.) You share three lives.</p><p>${'❤️'.repeat(s.lv)||'💔'} · cards called: <b>${s.sc}</b></p><div class=r style="gap:16px">${hlc(s.d[s.i])}${s.last?`<p><b>${s.last}</b></p>`:''}</div>`+(s.w!=null?`<h3>Game over! Your team called ${s.sc} cards right.</h3>`:s.t==c.me?`<br><button onclick="A('h')">Higher ⬆</button> <button class=o onclick="A('l')">Lower ⬇</button>`:`<p class=m>${E(c.n[s.t])} is deciding…</p>`),
 a:(s,c,k)=>{if(s.w!=null||s.t!=c.me)return;const a=s.d[s.i]%13,b=s.d[s.i+1]%13,ok=k=='h'?b>=a:b<=a;s.i++;
  if(ok){s.sc++;s.last='✅ Right'}else{s.lv--;s.last='❌ Wrong'}
  if(!s.lv||s.i>=51)s.w=1;else s.t=1-s.t;return 1}});
