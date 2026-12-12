// Simon Duel
reg({n:'Simon Duel',e:'🎵',init:()=>({seq:[],t:0,w:null}),
 v:(s,c)=>{const K=['🔴','🟢','🔵','🟡'],pr=window.pr||[],done=pr.length==s.seq.length;
  if(s.w!=null)return`<h3>🏆 ${E(c.n[s.w])} wins!</h3><p>Longest sequence: ${s.seq.length}</p>`;
  if(s.t!=c.me)return`<p class=m>Sequence length ${s.seq.length}</p><p>${E(c.n[s.t])} is repeating it…</p>`;
  if(window.sw)return`<p class=m>Memorize!</p><h1>${s.seq.map(i=>K[i]).join(' ')}</h1>`;
  return`<p>${done?'Now add one new color to the sequence:':'Repeat the sequence ('+pr.length+'/'+s.seq.length+')'}</p><div class=r>${K.map((k,i)=>`<button class=o style="font-size:34px" onclick="A('c',${i})">${k}</button>`).join('')}</div>`},
 a:(s,c,k,i)=>{if(s.w!=null||s.t!=c.me||window.sw)return;const pr=window.pr||(window.pr=[]);
  if(pr.length==s.seq.length){s.seq.push(i);s.t=1-s.t;return 1}
  if(i!=s.seq[pr.length]){s.w=1-c.me;return 1}pr.push(i);draw()},
 on:(s,c)=>{const k=s.seq.length+'.'+s.t;if(window.sk==k)return;window.sk=k;window.pr=[];window.sw=0;
  if(s.t==c.me&&s.seq.length&&s.w==null){window.sw=1;setTimeout(()=>{window.sw=0;draw()},800+500*s.seq.length);draw()}}});
