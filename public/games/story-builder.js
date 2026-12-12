// Story Builder
reg({n:'Story Builder',e:'📖',init:()=>({l:[],t:0}),
 v:(s,c)=>`<p class=m>Take turns adding one sentence.</p><div style="line-height:1.8">${s.l.map(x=>`<span class=p${x[0]}>${E(x[1])}</span>`).join(' ')||'<i class=m>Start the story…</i>'}</div>`+(s.t==c.me?`<br><input id=t placeholder="Your sentence" onkeydown="event.key=='Enter'&&A(this.value)"><br><br><button onclick="A($('#t').value)">Add</button>`:`<p class=m>${E(c.n[s.t])} is writing…</p>`),
 a:(s,c,x)=>{if(s.t!=c.me||!String(x).trim())return;s.l.push([c.me,String(x).trim()]);s.t=1-s.t;return 1}});
