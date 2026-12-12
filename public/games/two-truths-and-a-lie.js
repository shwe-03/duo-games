// Two Truths And A Lie
reg({n:'Two Truths & a Lie',e:'🤥',init:()=>({r:0,st:null,l:null,g:null}),
 v:(s,c)=>{if(!s.st)return c.me==s.r?`<p>Write two truths and one lie about yourself. Tick the lie:</p>${[0,1,2].map(i=>`<div class=r style="margin:6px 0"><input type=radio name=l value=${i} ${i==2?'checked':''} style="width:auto"><input id=s${i}></div>`).join('')}<button onclick="A('s',[0,1,2].map(i=>$('#s'+i).value),+document.querySelector('[name=l]:checked').value)">Submit</button>`:`<p class=m>Waiting for ${E(c.n[s.r])}…</p>`;
  const d=s.g!=null;return`<p>Which one is ${E(c.n[s.r])}'s lie?</p>`+s.st.map((t,i)=>`<button class=o style="display:block;width:100%;margin:6px 0;text-align:left" ${c.me==s.r||d?'disabled':''} onclick="A('g',${i})">${E(t)}${d&&i==s.l?' 🤥':''}</button>`).join('')+(d?`<p><b>${s.g==s.l?'Caught!':'Fooled you!'}</b></p><button onclick="A('n')">Swap roles</button>`:'')},
 a:(s,c,k,x,y)=>{if(k=='s'&&c.me==s.r&&!s.st){s.st=x.map(t=>t.trim()||'…');s.l=y;return 1}
  if(k=='g'&&c.me!=s.r&&s.g==null){s.g=x;return 1}if(k=='n'){s.r=1-s.r;s.st=null;s.l=null;s.g=null;return 1}}});
