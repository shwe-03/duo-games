// Reversi
const fl=(b,i,p)=>{const r=i/8|0,c=i%8,o=[];for(const dx of[-1,0,1])for(const dy of[-1,0,1]){if(!dx&&!dy)continue;let x=c+dx,y=r+dy;const t=[];
 while(x>=0&&x<8&&y>=0&&y<8&&b[y*8+x]==1-p){t.push(y*8+x);x+=dx;y+=dy}
 if(t.length&&x>=0&&x<8&&y>=0&&y<8&&b[y*8+x]==p)o.push(...t)}return o};
const mv=(b,p)=>b.map((v,i)=>v<0&&fl(b,i,p).length?i:-1).filter(i=>i>=0);
reg({n:'Reversi',e:'⚪',init:()=>{const b=Array(64).fill(-1);b[27]=b[36]=1;b[28]=b[35]=0;return{b,t:0,w:null}},
 v:(s,c)=>{const n=[0,1].map(p=>s.b.filter(x=>x==p).length),ok=s.w==null&&s.t==c.me?mv(s.b,c.me):[];
  return`<p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${['⚫','⚪'][p]} ${n[p]}`).join(' · ')}</p><p><b>${s.w==null?(s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"):s.w==2?'Draw!':'🏆 '+E(c.n[s.w])+' wins!'}</b></p><div class=b style="grid-template-columns:repeat(8,1fr)">${s.b.map((x,i)=>`<button onclick="A(${i})">${x<0?(ok.includes(i)?'<span class=m>•</span>':''):['⚫','⚪'][x]}</button>`).join('')}</div>`},
 a:(s,c,i)=>{if(s.w!=null||s.t!=c.me||s.b[i]>=0)return;const f=fl(s.b,i,c.me);if(!f.length)return;
  s.b[i]=c.me;f.forEach(j=>s.b[j]=c.me);const o=1-c.me;
  if(mv(s.b,o).length)s.t=o;else if(!mv(s.b,c.me).length){const n=[0,1].map(p=>s.b.filter(x=>x==p).length);s.w=n[0]==n[1]?2:n[0]>n[1]?0:1}return 1}});
