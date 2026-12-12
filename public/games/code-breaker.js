// Code Breaker (Mastermind): one hides a 4-colour code, the other gets 8 tries. Then swap. Fewest tries wins.
const CBC=['🔴','🟠','🟡','🟢','🔵','🟣'],
cbf=(g,k)=>{const e=g.filter((x,i)=>x==k[i]).length;let p=0;for(let c=0;c<6;c++)p+=Math.min(g.filter(x=>x==c).length,k.filter(x=>x==c).length);return[e,p-e]};
reg({n:'Code Breaker',e:'🔐',init:()=>({r:0,k:null,g:[],res:[null,null]}),
 v:(s,c)=>{const m=c.me,mk=s.r==m,br=1-s.r,sel=window.sel||[],code=a=>a.map(x=>CBC[x]).join(''),
  pal=CBC.map((x,i)=>`<button class=o style="font-size:34px;margin:4px" onclick="A('c',${i})">${x}</button>`).join(''),
  picker=`<p style="font-size:38px;min-height:52px;margin:6px 0">${code(sel)||'…'}</p>${pal}<br><button class=o onclick="A('x')">Clear</button> <button ${sel.length==4?'':'disabled'} onclick="A('ok')">Lock in</button>`,
  rows=s.g.map(([g,[e,p]])=>`<div style="font-size:28px">${code(g)} <span class=m style="font-size:15px">${e} ● right spot · ${p} ○ wrong spot</span></div>`).join(''),
  head=`<p class=m>${E(c.n[s.r])} hides the code · ${E(c.n[br])} breaks it (8 tries)</p>`;
  if(s.res[0]!=null&&s.res[1]!=null)return`<h3>${s.res[0]==s.res[1]?'Tie!':'🏆 '+E(c.n[s.res[0]<s.res[1]?0:1])+' wins!'}</h3><p>${[0,1].map(p=>E(c.n[p])+': '+(s.res[p]>8?'failed':s.res[p]+' tries')).join(' · ')}</p><p>Last code: ${code(s.k)}</p>`;
  if(!s.k)return head+(mk?'<p>Pick your secret code (4 colours, repeats allowed):</p>'+picker:'<p class=m>Waiting for the code…</p>');
  if(s.res[br]!=null)return head+rows+`<p><b>${s.res[br]>8?'Out of tries.':'Cracked in '+s.res[br]+'!'}</b> The code was ${code(s.k)}</p><button onclick="A('n')">Swap roles →</button>`;
  return head+(mk?`<p>Your secret: ${code(s.k)}</p>`:'')+rows+(mk?'<p class=m>Waiting for guesses…</p>':'<p>Your guess:</p>'+picker)},
 a:(s,c,k,x)=>{const m=c.me,mk=s.r==m;window.sel=window.sel||[];const sel=window.sel;
  if(k=='c'){if(sel.length<4){sel.push(x);draw()}return}
  if(k=='x'){window.sel=[];draw();return}
  if(k=='n'){if(s.res[1-s.r]!=null&&(s.res[0]==null||s.res[1]==null)){s.r=1-s.r;s.k=null;s.g=[];return 1}return}
  if(k=='ok'&&sel.length==4){const v=[...sel];window.sel=[];
   if(mk&&!s.k){s.k=v;return 1}
   if(!mk&&s.k&&s.res[m]==null){const f=cbf(v,s.k);s.g.push([v,f]);if(f[0]==4)s.res[m]=s.g.length;else if(s.g.length>=8)s.res[m]=9;return 1}}}});
