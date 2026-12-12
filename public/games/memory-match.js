// Memory Match
const EM=['🍎','🍋','🍇','🍓','🥝','🍑','🥑','🍒'];
reg({n:'Memory Match',e:'🃏',init:()=>({c:sh([...EM,...EM]),f:[],o:Array(16).fill(-1),t:0,sc:[0,0]}),
 v:(s,c)=>{const done=s.o.every(x=>x>=0);return`<p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${s.sc[p]}`).join(' · ')}</p><p><b>${done?(s.sc[0]==s.sc[1]?'Tie!':'🏆 '+E(c.n[s.sc[0]>s.sc[1]?0:1])+' wins!'):s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"}</b></p><div class=b style="grid-template-columns:repeat(4,1fr)">${s.c.map((x,i)=>`<button style="${s.o[i]>=0?'opacity:.45':''}" onclick="A(${i})">${s.o[i]>=0||s.f.includes(i)?x:'❔'}</button>`).join('')}</div>`},
 a:(s,c,i)=>{if(s.t!=c.me||s.f.length>=2||s.f.includes(i)||s.o[i]>=0)return;s.f.push(i);return 1},
 on:(s,c)=>{if(s.f.length==2&&s.t==c.me)setTimeout(()=>{if(S.f.length==2&&S.t==c.me){const[x,y]=S.f;if(S.c[x]==S.c[y]){S.o[x]=S.o[y]=c.me;S.sc[c.me]++}else S.t=1-S.t;S.f=[];tx({t:'s',s:S})}},1100)}});
