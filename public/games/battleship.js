// Battleship
const fleet=()=>{const u=new Set(),f=[];for(const L of[4,3,3,2])for(;;){const h=Math.random()<.5,x=Math.random()*(h?8-L:7)|0,y=Math.random()*(h?7:8-L)|0,c=Array.from({length:L},(_,i)=>h?y*7+x+i:(y+i)*7+x);
 if(c.some(i=>u.has(i)))continue;c.forEach(i=>u.add(i));f.push(c);break}return f};
reg({n:'Battleship',e:'🚢',init:()=>({f:[fleet(),fleet()],m:[Array(49).fill(-1),Array(49).fill(-1)],t:0,w:null}),
 v:(s,c)=>{const o=1-c.me,mine=s.f[c.me].flat(),sunk=s.f[o].filter(x=>x.every(i=>s.m[c.me][i]==1)).length,
  cell=(x,i)=>`<button ${s.t!=c.me||s.w!=null||x>=0?'disabled':''} style="${x>=0?'opacity:1':''}" onclick="A(${i})">${x==1?'💥':x==0?'•':''}</button>`;
  return`<p><b>${s.w!=null?'🏆 '+E(c.n[s.w])+' wins!':s.t==c.me?'Your turn: fire!':E(c.n[s.t])+"'s turn"}</b></p><p class=m>Enemy fleet · ships sunk ${sunk}/4</p><div class=b style="grid-template-columns:repeat(7,1fr)">${s.m[c.me].map(cell).join('')}</div><p class=m>Your fleet</p><div class=b style="grid-template-columns:repeat(7,1fr);max-width:240px">${s.m[o].map((x,i)=>`<button disabled style="opacity:1;font-size:14px">${x==1?'💥':mine.includes(i)?'🚢':x==0?'•':''}</button>`).join('')}</div>`},
 a:(s,c,i)=>{if(s.t!=c.me||s.w!=null||s.m[c.me][i]>=0)return;const o=1-c.me;s.m[c.me][i]=s.f[o].flat().includes(i)?1:0;
  if(s.f[o].flat().every(j=>s.m[c.me][j]==1))s.w=c.me;else s.t=o;return 1}});
