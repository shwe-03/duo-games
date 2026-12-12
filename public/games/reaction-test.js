// Reaction Test
reg({n:'Reaction Test',e:'⚡',init:()=>({i:0,id:Date.now(),d:rnd(),h:[]}),
 v:(s,c)=>{const r=[s.r0,s.r1],w=[0,1].map(p=>s.h.filter(x=>x==p).length),sc=`${E(c.n[0])} ${w[0]} – ${w[1]} ${E(c.n[1])}`;
  if(s.i>=5)return`<h3>${w[0]==w[1]?'Tie!':'🏆 '+E(c.n[w[0]>w[1]?0:1])+' wins!'}</h3><p>${sc}</p>`;
  if(r[0]!=null&&r[1]!=null)return`<p class=m>Round ${s.i+1}/5 · ${sc}</p>${[0,1].map(p=>`<p><b class=p${p}>${E(c.n[p])}</b>: ${r[p]<0?'false start':r[p]+' ms'}</p>`).join('')}<button onclick="A('n')">Next →</button>`;
  return`<p class=m>Round ${s.i+1}/5 · ${sc}</p><p>Tap the moment it turns green. Too early is a false start.</p><button onclick="A('t')" ${r[c.me]!=null?'disabled':''} style="width:100%;height:160px;font-size:24px;background:${window.go?'#1fb86a':'#7a6f96'}">${r[c.me]!=null?'Waiting…':window.go?'TAP!':'Wait…'}</button>`},
 a:(s,c,k)=>{if(k=='n'){if(s.r0!=null&&s.r1!=null){const x=s.r0,y=s.r1;s.h.push(x<0&&y<0?-1:x<0?1:y<0?0:x==y?-1:x<y?0:1);delete s.r0;delete s.r1;s.i++;s.d=rnd();return 1}return}
  if(s['r'+c.me]==null)c.set('r'+c.me,window.go?Math.round(performance.now()-window.go):-1)},
 on:(s,c)=>{const k=s.id+'.'+s.i;if(s.i>=5||s['r'+c.me]!=null||window.tid==k)return;window.tid=k;window.go=0;
  setTimeout(()=>{if(S&&S.i==s.i&&S['r'+c.me]==null){window.go=performance.now();draw()}},s.d)}});
