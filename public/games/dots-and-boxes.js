// Dots And Boxes
reg({n:'Dots & Boxes',e:'🔲',init:()=>({e:Array(40).fill(-1),o:Array(16).fill(-1),t:0,sc:[0,0]}),
 v:(s,c)=>{const g=Array(9).fill(0).map((_,i)=>i%2?'1fr':'12px').join(' '),done=s.o.every(x=>x>=0),col=x=>x<0?'var(--ln)':x?'var(--b)':'var(--a)';let h='';
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
   if(i%2==0&&j%2==0)h+='<i style="background:var(--mu);border-radius:50%"></i>';
   else if(i%2==0){const k=i/2*4+(j-1)/2;h+=`<i onclick="A(${k})" style="background:${col(s.e[k])};cursor:pointer;margin:4px 0"></i>`}
   else if(j%2==0){const k=20+(i-1)/2*5+j/2;h+=`<i onclick="A(${k})" style="background:${col(s.e[k])};cursor:pointer;margin:0 4px"></i>`}
   else{const o=s.o[(i-1)/2*4+(j-1)/2];h+=`<i style="display:flex;align-items:center;justify-content:center;font-weight:600" class=p${o}>${o<0?'':E(c.n[o][0])}</i>`}}
  return`<p class=m>Draw a line. Complete a box to score and go again.</p><p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${s.sc[p]}`).join(' · ')}</p><p><b>${done?(s.sc[0]==s.sc[1]?'Tie!':'🏆 '+E(c.n[s.sc[0]>s.sc[1]?0:1])+' wins!'):s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"}</b></p><div style="display:grid;aspect-ratio:1;max-width:360px;grid-template-columns:${g};grid-template-rows:${g}">${h}</div>`},
 a:(s,c,k)=>{if(s.t!=c.me||s.e[k]>=0)return;s.e[k]=c.me;let g=0;
  for(let r=0;r<4;r++)for(let q=0;q<4;q++){const b=r*4+q;if(s.o[b]<0&&[b,b+4,20+r*5+q,21+r*5+q].every(x=>s.e[x]>=0)){s.o[b]=c.me;s.sc[c.me]++;g++}}
  if(!g)s.t=1-s.t;return 1}});
