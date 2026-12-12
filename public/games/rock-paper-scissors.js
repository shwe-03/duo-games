// Rock Paper Scissors
const E3=['✊','✋','✌️'];
reg({n:'Rock Paper Scissors',e:'✊',init:()=>({h:[]}),
 v:(s,c)=>{const a=[s.p0,s.p1],d=a[0]!=null&&a[1]!=null,w=[0,1].map(p=>s.h.filter(x=>x==p).length);
  return`<p class=m>${E(c.n[0])} ${w[0]} – ${w[1]} ${E(c.n[1])}</p>`+(d?`<h1>${E3[a[0]]} vs ${E3[a[1]]}</h1><p>${a[0]==a[1]?'Draw':'🏆 '+E(c.n[(a[0]-a[1]+3)%3==1?0:1])}</p><button onclick="A('n')">Next round</button>`:a[c.me]!=null?'<p class=m>Waiting…</p>':E3.map((x,i)=>`<button class=o style="font-size:40px" onclick="A(${i})">${x}</button>`).join(' '))},
 a:(s,c,i)=>{if(i=='n'){if(s.p0!=null&&s.p1!=null){const x=s.p0,y=s.p1;s.h.push(x==y?-1:(x-y+3)%3==1?0:1);delete s.p0;delete s.p1;return 1}return}c.set('p'+c.me,i)}});
