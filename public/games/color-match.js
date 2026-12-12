// Color Match (UNO-style): play a card with the same colour or number. Skip = play again, +2 = opponent draws two. Empty your hand to win.
const UC={R:'#e5484d',Y:'#d99a00',G:'#2da44e',B:'#2f6fed'},fresh=()=>sh([...'RYGB'].flatMap(q=>[...'123456789123456789SSDD'].map(v=>q+v))),
cl=x=>x[1]=='S'?'⏭':x[1]=='D'?'+2':x[1],
card=(x,i,on)=>`<button ${on?'':'disabled'} style="background:${UC[x[0]]};color:#fff;opacity:${on?1:.4};min-width:68px;height:96px;font-size:28px;margin:4px;padding:0" onclick="A('p',${i})">${cl(x)}</button>`;
reg({n:'Color Match',e:'🎴',init:()=>{const d=fresh(),h=[d.splice(0,7),d.splice(0,7)],top=d.splice(d.findIndex(x=>/\d/.test(x[1])),1)[0];return{d,h,top,t:0,w:null}},
 v:(s,c)=>{const m=c.me,my=s.t==m&&s.w==null;
  return`<p><b>${s.w!=null?'🏆 '+E(c.n[s.w])+' wins!':my?'Your turn':E(c.n[s.t])+"'s turn"}</b> <span class=m>· ${E(c.n[1-m])} holds ${s.h[1-m].length} cards</span></p><div class=r style="gap:16px"><div style="background:${UC[s.top[0]]};color:#fff;width:76px;height:108px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:36px">${cl(s.top)}</div><button class=o ${my?'':'disabled'} onclick="A('d')">Draw a card<br>(ends your turn)</button></div><p class=m>Your hand</p><div>${s.h[m].map((x,i)=>card(x,i,my&&(x[0]==s.top[0]||x[1]==s.top[1]))).join('')}</div>`},
 a:(s,c,k,i)=>{if(s.w!=null||s.t!=c.me)return;const m=c.me,o=1-m,H=s.h[m],take=(h,n)=>{for(;n>0;n--){if(!s.d.length)s.d=fresh();h.push(s.d.pop())}};
  if(k=='d'){take(H,1);s.t=o;return 1}
  const x=H[i];if(!x||!(x[0]==s.top[0]||x[1]==s.top[1]))return;
  H.splice(i,1);s.top=x;if(!H.length){s.w=m;return 1}
  if(x[1]=='D')take(s.h[o],2);if(x[1]!='S'&&x[1]!='D')s.t=o;return 1}});
