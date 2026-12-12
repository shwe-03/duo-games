// Tap Battle
reg({n:'Tap Battle',e:'👆',init:()=>({id:0}),
 v:(s,c)=>{const r=[s.t0,s.t1];
  if(r[0]!=null&&r[1]!=null)return`<h3>${r[0]==r[1]?'Tie!':'🏆 '+E(c.n[r[0]>r[1]?0:1])+' wins!'}</h3>`+[0,1].map(p=>`<p><b class=p${p}>${E(c.n[p])}</b>: ${r[p]} taps</p>`).join('')+`<button onclick="A('s')">Rematch</button>`;
  if(!s.id)return`<p class=m>Tap as fast as you can for 10 seconds. A 3-second countdown starts on both screens.</p><button onclick="A('s')">Start</button>`;
  if(r[c.me]!=null)return`<p class=m>Done: ${r[c.me]} taps. Waiting for ${E(c.n[1-c.me])}…</p>`;
  return window.tr?`<p>Time left: <b id=tl>10</b>s</p><button id=tb onclick="window.cnt++;this.textContent=window.cnt" style="width:100%;height:180px;font-size:48px">${window.cnt}</button>`:'<h2>Get ready…</h2>'},
 a:(s,c)=>{s.id=Date.now();delete s.t0;delete s.t1;return 1},
 on:(s,c)=>{if(!s.id||window.tk==s.id)return;window.tk=s.id;window.cnt=0;window.tr=0;
  setTimeout(()=>{window.tr=1;const end=performance.now()+10000;draw();
   const iv=setInterval(()=>{const l=Math.ceil((end-performance.now())/1000),e=$('#tl');if(e)e.textContent=Math.max(l,0);if(l<=0){clearInterval(iv);window.tr=0;c.set('t'+c.me,window.cnt)}},150)},3000)}});
