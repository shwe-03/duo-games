// Word Chain
reg({n:'Word Chain',e:'🔗',init:()=>({l:[],t:0,w:null}),
 v:(s,c)=>{const p=s.l.at(-1);return`<p class=m>Each word starts with the last letter of the previous one. No repeats.</p><p>${s.l.map(x=>E(x)).join(' → ')||'<i class=m>Say any word to begin</i>'}</p>`+(s.w!=null?`<h3>🏆 ${E(c.n[s.w])} wins!</h3>`:s.t==c.me?`<p>${p?'Start with <b>'+p.at(-1)+'</b>':''}</p><input id=t autocomplete=off onkeydown="event.key=='Enter'&&A('w',this.value)"><br><br><button onclick="A('w',$('#t').value)">Add word</button> <button class=o onclick="A('q')">I'm stuck</button>`:`<p class=m>${E(c.n[s.t])} is thinking…</p>`)},
 a:(s,c,k,x)=>{if(s.w!=null||s.t!=c.me)return;if(k=='q'){s.w=1-c.me;return 1}
  x=String(x||'').toLowerCase().replace(/[^a-z]/g,'');const p=s.l.at(-1);if(x.length<2)return;
  if(p&&x[0]!=p.at(-1))return alert('Must start with "'+p.at(-1)+'"');if(s.l.includes(x))return alert('Already used!');
  s.l.push(x);s.t=1-s.t;return 1}});
