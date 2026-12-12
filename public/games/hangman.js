// Hangman
reg({n:'Hangman',e:'🔤',init:()=>({r:0,w:'',g:''}),
 v:(s,c)=>{if(!s.w)return c.me==s.r?`<p>Pick a secret word for ${E(c.n[1-s.r])}:</p><input id=t maxlength=14><br><br><button onclick="A('w',$('#t').value)">Set word</button>`:`<p class=m>${E(c.n[s.r])} is choosing a word…</p>`;
  const bad=[...s.g].filter(x=>!s.w.includes(x)),m=[...s.w].map(x=>s.g.includes(x)?x:'_'),won=!m.includes('_'),lost=bad.length>=6;
  return`<h1 style="letter-spacing:6px">${(lost||c.me==s.r?[...s.w]:m).join(' ')}</h1><p>Misses ${bad.length}/6 ${bad.join(' ')}</p>`+(won||lost?`<h3>${won?'Guessed it! 🎉':'Out of lives 💀'}</h3><button onclick="A('n')">Swap roles</button>`:c.me==s.r?`<p class=m>${E(c.n[1-s.r])} is guessing…</p>`:[...'abcdefghijklmnopqrstuvwxyz'].map(l=>`<button class=o style="padding:6px 10px;margin:2px" ${s.g.includes(l)?'disabled':''} onclick="A('g','${l}')">${l}</button>`).join(''))},
 a:(s,c,k,x)=>{if(k=='n'){s.r=1-s.r;s.w='';s.g='';return 1}
  if(k=='w'&&c.me==s.r&&!s.w){s.w=String(x).toLowerCase().replace(/[^a-z]/g,'');return!!s.w}
  if(k=='g'&&c.me!=s.r&&!s.g.includes(x)){s.g+=x;return 1}}});
