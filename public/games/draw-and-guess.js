// Draw And Guess
const DRW=['cat','pizza','rocket','guitar','castle','bicycle','umbrella','volcano','robot','sunflower','snowman','airplane'];
const ch=w=>sh([w,...sh(DRW.filter(x=>x!=w)).slice(0,3)]);
reg({n:'Draw & Guess',e:'🎨',init:()=>{const w=R(DRW);return{r:0,w,o:ch(w),st:[],ok:null}},
 v:(s,c)=>{const dr=c.me==s.r;return`<p>${dr?'Draw: <b>'+s.w+'</b>':'<b class=p'+s.r+'>'+E(c.n[s.r])+'</b> is drawing. Guess it!'}</p><canvas id=cv width=400 height=400></canvas>`+(s.ok?`<h3>🎉 ${E(c.n[s.ok-1])} got it: ${s.w}</h3><button onclick="A('n')">Swap & next</button>`:dr?'<p class=m>Lift your finger to send each stroke.</p>':`<br><input id=t placeholder="Your guess" onkeydown="event.key=='Enter'&&A('g',this.value)"><br><br><button onclick="A('g',$('#t').value)">Guess</button><p class=m>Stuck? Pick one:</p>${s.o.map(x=>`<button class=o style="margin:4px" onclick="A('g','${x}')">${x}</button>`).join('')}`)},
 a:(s,c,k,x)=>{if(k=='n'){s.r=1-s.r;s.w=R(DRW);s.o=ch(s.w);s.st=[];s.ok=null;return 1}
  if(k=='g'&&c.me!=s.r&&!s.ok){if(String(x).trim().toLowerCase()==s.w){s.ok=c.me+1;return 1}alert('Nope, try again!')}},
 on:(s,c)=>{const cv=$('#cv');if(!cv)return;const x=cv.getContext('2d');x.lineWidth=5;x.lineCap=x.lineJoin='round';x.strokeStyle='#241a3d';
  s.st.forEach(a=>{x.beginPath();a.forEach(([u,v],i)=>i?x.lineTo(u,v):x.moveTo(u,v));x.stroke()});
  if(c.me!=s.r||s.ok)return;let cur=null;const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*400/r.height]};
  cv.onpointerdown=e=>{cur=[pt(e)];cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!cur)return;cur.push(pt(e));x.beginPath();x.moveTo(...cur.at(-2));x.lineTo(...cur.at(-1));x.stroke()};
  cv.onpointerup=()=>{if(cur){S.st.push(cur);cur=null;tx({t:'s',s:S})}}}});
