// 21 Showdown: hit or stand. Closest to 21 without going over wins.
const bjt=h=>{const t=h.reduce((a,n)=>a+Math.min(n%13+1,10),0);return h.some(n=>n%13==0)&&t+10<=21?t+10:t},
bjc=n=>`<span style="display:inline-block;border:1px solid var(--ln);border-radius:8px;padding:10px 12px;margin:3px;font-size:24px;background:var(--bg);color:${n>=13&&n<39?'#e5484d':'inherit'}">${['A',2,3,4,5,6,7,8,9,10,'J','Q','K'][n%13]}${'♠♥♦♣'[n/13|0]}</span>`;
reg({n:'21 Showdown',e:'🂡',init:()=>{const d=sh([...Array(52).keys()]);return{h:[d.splice(0,2),d.splice(0,2)],d,st:[0,0],t:0,w:null}},
 v:(s,c)=>`<p><b>${s.w==null?(s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"):s.w==2?'Draw!':'🏆 '+E(c.n[s.w])+' wins!'}</b></p>`+[0,1].map(p=>`<div class=c style="margin:8px 0"><b class=p${p}>${E(c.n[p])}</b> · <b>${bjt(s.h[p])}</b> ${s.st[p]==2?'💥 bust':s.st[p]==1?'✋ stands':''}<br>${s.h[p].map(bjc).join('')}</div>`).join('')+(s.w==null&&s.t==c.me?`<button onclick="A('h')">Hit</button> <button class=o onclick="A('s')">Stand</button>`:''),
 a:(s,c,k)=>{if(s.w!=null||s.t!=c.me)return;const m=c.me,o=1-m,H=s.h[m];
  if(k=='h'){H.push(s.d.pop());if(bjt(H)>21)s.st[m]=2}else s.st[m]=1;
  if(s.st[m]&&s.st[o]){const a=s.h.map((h,p)=>s.st[p]==2?-1:bjt(h));s.w=a[0]==a[1]?2:a[0]>a[1]?0:1}else if(s.st[m])s.t=o;return 1}});
