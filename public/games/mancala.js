// Mancala (Kalah): sow stones to the right, land in your store for another turn, capture from empty pits.
reg({n:'Mancala',e:'🥜',init:()=>({b:[4,4,4,4,4,4,0,4,4,4,4,4,4,0],t:0,w:null}),
 v:(s,c)=>{const m=c.me,o=1-m,F='clamp(22px,5vw,40px)',
  st=(i,col,p)=>`<div style="grid-row:1/3;grid-column:${col};display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid var(--ln);border-radius:16px;background:var(--bg);font-size:${F};font-weight:600"><span class=p${p} style="font-size:12px">${E(c.n[p])}</span>${s.b[i]}</div>`,
  pit=(i,row,col,mine)=>`<button style="grid-row:${row};grid-column:${col};aspect-ratio:1;padding:0;font-size:${F}" ${!mine||s.t!=m||s.w!=null||!s.b[i]?'disabled':''} onclick="A(${i})">${s.b[i]}</button>`;
  return`<p class=m>Tap one of your pits (bottom row) to sow its stones to the right. End in your store for another turn. End in an empty pit of yours to capture the stones opposite.</p><p><b>${s.w==null?(s.t==m?'Your turn':E(c.n[s.t])+"'s turn"):s.w==2?'Draw!':'🏆 '+E(c.n[s.w])+' wins!'}</b></p><div style="display:grid;grid-template-columns:1.2fr repeat(6,1fr) 1.2fr;gap:8px">${st(o*7+6,1,o)}${[5,4,3,2,1,0].map((k,j)=>pit(o*7+k,1,j+2,0)).join('')}${[0,1,2,3,4,5].map(k=>pit(m*7+k,2,k+2,1)).join('')}${st(m*7+6,8,m)}</div>`},
 a:(s,c,i)=>{const p=c.me,lo=p*7;if(s.w!=null||s.t!=p||i<lo||i>lo+5||!s.b[i])return;
  let n=s.b[i],j=i;s.b[i]=0;const skip=(1-p)*7+6;
  while(n){j=(j+1)%14;if(j==skip)continue;s.b[j]++;n--}
  if(j>=lo&&j<=lo+5&&s.b[j]==1&&s.b[12-j]){s.b[lo+6]+=s.b[12-j]+1;s.b[j]=0;s.b[12-j]=0}
  if(j!=lo+6)s.t=1-p;
  if([0,1].some(q=>s.b.slice(q*7,q*7+6).every(x=>!x))){for(const q of[0,1])for(let k=q*7;k<q*7+6;k++){s.b[q*7+6]+=s.b[k];s.b[k]=0}
   s.w=s.b[6]==s.b[13]?2:s.b[6]>s.b[13]?0:1}
  return 1}});
