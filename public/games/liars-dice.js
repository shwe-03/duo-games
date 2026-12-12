// Liar's Dice: bid how many dice of one face are on the table (both hands), or call "Liar!". Lose all five dice and you're out.
const roll=n=>Array.from({length:n},()=>1+Math.random()*6|0);
reg({n:"Liar's Dice",e:'🎲',init:()=>({d:[roll(5),roll(5)],n:[5,5],bid:null,t:0,rv:null,w:null}),
 v:(s,c)=>{const m=c.me,o=1-m,D=['','⚀','⚁','⚂','⚃','⚄','⚅'],ds=a=>a.map(x=>`<span style="font-size:44px">${D[x]}</span>`).join(' '),tot=s.n[0]+s.n[1],
  head=`<p class=m>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${s.n[p]} dice`).join(' · ')}</p>`;
  if(s.w!=null)return head+`<h3>🏆 ${E(c.n[s.w])} wins!</h3>`;
  if(s.rv)return head+`<p>${E(c.n[o])}: ${ds(s.d[o])}</p><p>${E(c.n[m])}: ${ds(s.d[m])}</p><p>The bid was <b>${s.rv.q} × ${D[s.rv.f]}</b>. Actual count: <b>${s.rv.cnt}</b>.</p><p><b>${E(c.n[s.rv.lose])}</b> loses a die.</p><button onclick="A('n')">Next round →</button>`;
  const mine=`<p class=m>Your dice (hidden from ${E(c.n[o])}):</p><p>${ds(s.d[m])}</p>`,bid=s.bid?`<p>Current bid: <b>${s.bid[0]} × ${D[s.bid[1]]}</b></p>`:'<p class=m>No bid yet. Make the opening bid.</p>';
  if(s.t!=m)return head+mine+bid+`<p class=m>${E(c.n[s.t])} is deciding…</p>`;
  const sel='style="padding:12px;font-size:18px;border-radius:10px"';
  return head+mine+bid+`<div class=r><select id=bq ${sel}>${Array.from({length:tot},(_,i)=>`<option>${i+1}</option>`).join('')}</select> ×<select id=bf ${sel}>${[1,2,3,4,5,6].map(f=>`<option value=${f}>${D[f]} ${f}</option>`).join('')}</select><button onclick="A('b',$('#bq').value,$('#bf').value)">Bid</button>${s.bid?'<button class=o onclick="A(\'l\')">Call liar! ✋</button>':''}</div>`},
 a:(s,c,k,x,y)=>{if(s.w!=null)return;const m=c.me,o=1-m;
  if(k=='n'){if(!s.rv)return;const l=s.rv.lose;s.n[l]--;if(!s.n[l])s.w=1-l;else{s.t=l;s.d=[roll(s.n[0]),roll(s.n[1])];s.bid=null;s.rv=null}return 1}
  if(s.t!=m||s.rv)return;
  if(k=='b'){const q=+x,f=+y;if(!(q>=1&&q<=s.n[0]+s.n[1]&&f>=1&&f<=6))return;
   if(s.bid&&!(q>s.bid[0]||(q==s.bid[0]&&f>s.bid[1])))return alert('Raise the quantity, or keep it and raise the face.');
   s.bid=[q,f];s.t=o;return 1}
  if(k=='l'&&s.bid){const[q,f]=s.bid,cnt=s.d[0].concat(s.d[1]).filter(v=>v==f).length;s.rv={q,f,cnt,lose:cnt>=q?m:o};return 1}}});
