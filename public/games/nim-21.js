// Nim 21
reg({n:'Nim 21',e:'🪨',init:()=>({k:21,t:0,w:null}),
 v:(s,c)=>`<p class=m>Take 1–3 stones. Whoever takes the last one loses.</p><h2>${'🪨'.repeat(s.k)||'—'}</h2>`+(s.w!=null?`<h3>🏆 ${E(c.n[s.w])} wins!</h3>`:`<p>${s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"}</p>`+[1,2,3].map(x=>`<button style="margin:4px" ${s.t!=c.me||x>s.k?'disabled':''} onclick="A(${x})">Take ${x}</button>`).join('')),
 a:(s,c,x)=>{if(s.t!=c.me||s.w!=null||x>s.k)return;s.k-=x;if(s.k==0)s.w=1-c.me;else s.t=1-s.t;return 1}});
