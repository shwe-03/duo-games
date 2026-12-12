// Pig
reg({n:'Pig (dice)',e:'🎲',init:()=>({sc:[0,0],t:0,p:0,d:0}),
 v:(s,c)=>{const w=s.sc.findIndex(x=>x>=50);return`<p class=m>First to 50. Rolling a 1 loses the turn's points. Hold to bank them.</p><p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${s.sc[p]}`).join(' · ')}</p>`+(w>=0?`<h3>🏆 ${E(c.n[w])} wins!</h3>`:`<h1>${s.d?'⚀⚁⚂⚃⚄⚅'[s.d-1]:'🎲'}</h1><p>Turn points: <b>${s.p}</b> · ${s.t==c.me?'your turn':E(c.n[s.t])+"'s turn"}</p><button ${s.t!=c.me?'disabled':''} onclick="A('r')">Roll</button> <button class=o ${s.t!=c.me||!s.p?'disabled':''} onclick="A('h')">Hold</button>`)},
 a:(s,c,k)=>{if(s.t!=c.me||s.sc.some(x=>x>=50))return;
  if(k=='r'){s.d=1+Math.random()*6|0;if(s.d==1){s.p=0;s.t=1-s.t}else s.p+=s.d}
  else if(s.p){s.sc[c.me]+=s.p;s.p=0;s.d=0;if(s.sc[c.me]<50)s.t=1-s.t}return 1}});
