// Chomp: eat a square and everything to its lower right. Whoever has to eat the poison ☠️ loses.
reg({n:'Chomp',e:'🍫',init:()=>({b:Array(35).fill(1),t:0,w:null}),
 v:(s,c)=>`<p class=m>Tap a square to eat it and everything to its lower right. Never eat the ☠️!</p><p><b>${s.w!=null?'🏆 '+E(c.n[s.w])+' wins!':s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"}</b></p><div class=b style="grid-template-columns:repeat(7,1fr)">${s.b.map((x,i)=>`<button style="${x?'':'visibility:hidden'}" onclick="A(${i})">${i?'🍫':'☠️'}</button>`).join('')}</div>`,
 a:(s,c,i)=>{if(s.w!=null||s.t!=c.me||!s.b[i])return;const r=i/7|0,q=i%7;s.b.forEach((x,j)=>{if((j/7|0)>=r&&j%7>=q)s.b[j]=0});if(!i)s.w=1-c.me;else s.t=1-s.t;return 1}});
