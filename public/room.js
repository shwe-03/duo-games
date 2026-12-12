// Room page: connects to this room's Durable Object and renders the menu or the current game.
const code=(new URLSearchParams(location.search).get('c')||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);
if(!code)location.replace('/');
else if(!localStorage.nm||!sessionStorage.ok)location.replace('/?c='+code); // confirm your name first
let ws,me=0,pl=[],gid=null,S=null,pg=null,leaving=0,
id=localStorage.id||(localStorage.id=Math.random().toString(36).slice(2)),name=localStorage.nm||'';
const tx=o=>ws&&ws.readyState==1&&ws.send(JSON.stringify(o));
const C=()=>({me,n:pl.map(p=>p.n),set:(k,v,x)=>tx({t:'k',k,v,x}),put:s=>tx({t:'s',s})});
function A(...a){if(G[gid].a(S,C(),...a))tx({t:'s',s:S})}


function connect(){
 ws=new WebSocket((location.protocol=='https:'?'wss://':'ws://')+location.host+'/ws/'+code);
 ws.onopen=()=>tx({t:'hi',id,n:name});
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.t=='c')return chatAdd(m.m);if(m.t=='h')return chatHist(m.l);if(m.t=='full'){alert('This room already has two players.');return leave()}
  pl=m.p;me=m.me;gid=m.g;S=m.s;draw()};
 ws.onclose=()=>{if(!leaving)setTimeout(connect,1500)}}
function leave(){leaving=1;ws&&ws.close();location.href='/'}
function rename(){const n=(prompt('Your name',name)||'').trim().slice(0,20);if(n){name=n;localStorage.nm=n;tx({t:'n',n})}}
const copy=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.origin+'/?c='+code);alert('Invite link copied. Send it to your partner!')};
const menu=()=>`<h2>Pick a game</h2><div class="g gm">${G.map((g,i)=>`<button onclick="tx({t:'g',g:${i},s:G[${i}].init()})"><span class=ge>${g.e}</span>${g.n}</button>`).join('')}</div>`;
function draw(){const a=$('#app'),sv={};
 a.querySelectorAll('input[id]').forEach(i=>sv[i.id]=[i.value,i==document.activeElement]);
 let h=`<div class=r><h2 style="margin-right:auto">Room ${code}</h2><button class=o onclick="copy()">Copy invite</button><button class=o onclick="leave()">Leave</button></div><div class=m>${pl.map((p,i)=>`<span class=p${i}>${p.on?'●':'○'} ${E(p.n)}</span>${i==me?' <button class=o style="padding:2px 10px;font-size:14px" onclick="rename()">✏️ rename</button>':''}`).join(' &nbsp; ')}</div>`;
 if(pl.length<2)h+='<div class=c>Waiting for your partner. Send them the invite link.</div>';
 else if(gid==null)h+=menu();
 else{const g=G[gid];h+=`<div class=r style="margin-top:12px"><button class=o onclick="tx({t:'g',g:null,s:null})">← Games</button><h2>${g.e} ${g.n}</h2></div><div class=c>${g.v(S,C())}</div><button class=o onclick="tx({t:'s',s:G[gid].init()})">Restart</button>`}
 a.innerHTML=h;
 if(pg===gid)for(const k in sv){const i=document.getElementById(k);if(i&&i.type!='radio'){i.value=sv[k][0];if(sv[k][1])i.focus()}}
 pg=gid;
 if(gid!=null&&pl.length>1&&G[gid].on)G[gid].on(S,C())}
if(code&&localStorage.nm&&sessionStorage.ok){document.title='Room '+code+' · Duo Games';connect();draw()}
