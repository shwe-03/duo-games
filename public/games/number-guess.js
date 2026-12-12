// Number Guess
reg({n:'Number Guess',e:'🔢',init:()=>({x:1+Math.random()*100|0,t:0,l:[],w:null}),
 v:(s,c)=>`<p class=m>Secret number from 1 to 100. Take turns guessing.</p>`+s.l.slice(-6).map(l=>`<div><b class=p${l[0]}>${E(c.n[l[0]])}</b>: ${l[1]} → ${l[2]}</div>`).join('')+(s.w!=null?`<h3>🏆 ${E(c.n[s.w])} got it!</h3>`:s.t==c.me?`<br><input id=t type=number onkeydown="event.key=='Enter'&&A(this.value)"><br><br><button onclick="A($('#t').value)">Guess</button>`:`<p class=m>${E(c.n[s.t])} is guessing…</p>`),
 a:(s,c,g)=>{g=+g;if(s.w!=null||s.t!=c.me||!g)return;s.l.push([c.me,g,g==s.x?'🎯':g<s.x?'higher ⬆':'lower ⬇']);if(g==s.x)s.w=c.me;else s.t=1-s.t;return 1}});
