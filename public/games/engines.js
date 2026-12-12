// Shared game engines + the registry. Each game file calls reg(...) to add itself to the menu.
const G=[],reg=g=>G.push(g);

// Grid games: tic-tac-toe, connect four, gomoku
const grid=(n,e,w,h,k,gr,mk)=>({n,e,init:()=>({b:Array(w*h).fill(-1),t:0,w:null}),
v:(s,c)=>`<p><b>${s.w==null?(s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"):s.w==2?'Draw!':'🏆 '+E(c.n[s.w])+' wins!'}</b> <span class=m>You are ${mk[c.me]}</span></p><div class=b style="grid-template-columns:repeat(${w},1fr)">${s.b.map((x,i)=>`<button onclick="A(${i})">${x<0?'':mk[x]}</button>`).join('')}</div>`,
a:(s,c,i)=>{if(s.w!=null||s.t!=c.me)return;
 if(gr){const x=i%w;i=-1;for(let r=h-1;r>=0;r--)if(s.b[r*w+x]<0){i=r*w+x;break}}
 if(i<0||s.b[i]>=0)return;s.b[i]=c.me;
 const at=(x,y)=>x>=0&&y>=0&&x<w&&y<h?s.b[y*w+x]:-2;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){let j=0;while(j<k&&at(x+dx*j,y+dy*j)==c.me)j++;if(j==k)s.w=c.me}
 if(s.w==null&&s.b.every(x=>x>=0))s.w=2;if(s.w==null)s.t=1-s.t;return 1}});

// Shared helpers: prompts look like "Question::A|B|C##suggestion|suggestion" (both parts optional)
const pz=s=>{const[qq,sg]=(s.q[s.i]||'').split('##'),[q,o]=qq.split('::');return{q,O:o&&o.split('|'),SG:sg&&sg.split('|')}},
rs=(x,O)=>typeof x=='number'?O[x]:x,
chips=(L,k)=>L.map((x,i)=>`<button class=o style="margin:4px" onclick="A('${k}',${i})">${E(x)}</button>`).join(''),
box=(k,b)=>`<input id=t maxlength=80 placeholder="Type your own…" onkeydown="event.key=='Enter'&&A('${k}',this.value)"><br><br><button onclick="A('${k}',$('#t').value)">${b}</button>`;

// Both answer secretly, then reveal. Pick an option or type your own; free-text prompts offer tappable suggestions.
const pr=(n,e,L,ot)=>({n,e,init:()=>({i:0,m:0,q:sh(L).slice(0,8)}),
v:(s,c)=>{if(s.i>=s.q.length)return'<h3>All done!</h3>'+(ot?`<p>You matched on <b>${s.m}</b> of ${s.q.length} 💞</p>`:'');
 const{q,O,SG}=pz(s),a=[s.a0,s.a1],d=a[0]!=null&&a[1]!=null,r=a.map(x=>rs(x,O)),
 h=`<p class=m>${s.i+1}/${s.q.length}${ot?' · matches '+s.m:''}</p><h3>${E(q)}</h3>`;
 if(d)return h+[0,1].map(j=>`<p><b class=p${j}>${E(c.n[j])}</b>: ${E(r[j])}</p>`).join('')+(ot&&same(r)?'<p>💞 Match!</p>':'')+`<button onclick="A('n')">Next →</button>`;
 if(a[c.me]!=null)return h+`<p class=m>Locked in ✔ waiting for ${E(c.n[1-c.me])}…</p>`;
 return h+(O?chips(O,'o')+'<p class=m>Or type your own:</p>'+box('t','Lock in'):box('t','Lock in')+(SG?'<p class=m>Not sure? Tap one:</p>'+chips(SG,'c'):''))},
a:(s,c,k,x)=>{if(k=='n'){if(s.a0!=null&&s.a1!=null){const{O}=pz(s);if(same([rs(s.a0,O),rs(s.a1,O)]))s.m++;s.i++;delete s.a0;delete s.a1;return 1}return}
 if(s['a'+c.me]==null){const{SG}=pz(s),v=k=='o'?x:k=='c'?SG[x]:String(x).trim();if(v!==''&&v!=null)c.set('a'+c.me,v)}}});

// One person answers about themselves, the other guesses. Type it or pick an option. Roles swap each round.
const kq=(n,e,L)=>({n,e,init:()=>({i:0,sc:0,q:sh(L).slice(0,8)}),
v:(s,c)=>{if(s.i>=s.q.length)return`<h3>You matched ${s.sc} of ${s.q.length}</h3>`;
 const sj=s.i%2,{q,O}=pz(s),mine=c.me==sj?'a':'g',
 h=`<p class=m>${s.i+1}/${s.q.length} · score ${s.sc}</p><p>About <b class=p${sj}>${E(c.n[sj])}</b></p><h3>${E(q)}</h3>`;
 if(s.a!=null&&s.g!=null){const a=rs(s.a,O),g=rs(s.g,O),ok=same([a,g])||s.ok;
  return h+`<p>${E(c.n[sj])} said <b>${E(a)}</b>, ${E(c.n[1-sj])} guessed <b>${E(g)}</b> ${ok?'✅':'❌'}</p>`+(ok?'':'<p class=m>Different words, same idea?</p><button class=o onclick="A(\'k\')">Count it ✅</button> ')+`<button onclick="A('n')">Next →</button>`}
 if(s[mine]!=null)return h+'<p class=m>Waiting…</p>';
 return h+`<p class=m>${c.me==sj?'Answer for yourself. Pick one or type your own:':'Type your guess, or pick an option if you\'re stuck:'}</p>`+chips(O,'o')+box('t','Lock in')},
a:(s,c,k,x)=>{if(k=='k'){s.ok=1;return 1}
 if(k=='n'){if(s.a!=null&&s.g!=null){const{O}=pz(s);s.sc+=(same([rs(s.a,O),rs(s.g,O)])||s.ok)?1:0;s.i++;delete s.a;delete s.g;delete s.ok;return 1}return}
 const v=k=='o'?x:String(x).trim();if(v!==''&&v!=null)c.set(c.me==s.i%2?'a':'g',v)}});

// Truth-or-dare style cards, taking turns
const cd=(n,e,D)=>({n,e,init:()=>({t:0,c:null}),
v:(s,c)=>s.c?`<p class=m><b class=p${s.t}>${E(c.n[s.t])}</b>'s turn · ${E(s.k)}</p><h2 style="font-weight:500">${E(s.c)}</h2><button onclick="A('d')">Done ✔</button>`
 :s.t==c.me?`<p>Your turn — pick one:</p><div class=r>${Object.keys(D).map((k,i)=>`<button onclick="A('p',${i})">${k}</button>`).join('')}</div>`:`<p class=m>Waiting for ${E(c.n[s.t])} to pick…</p>`,
a:(s,c,k,i)=>{if(k=='d'){s.c=null;s.t=1-s.t;return 1}if(s.t==c.me&&!s.c){s.k=Object.keys(D)[i];s.c=R(D[s.k]);return 1}}});

// First correct answer wins the round. Type it, or tap an option / hint if you're stuck.
const inp=`<input id=t autocomplete=off autocapitalize=off onkeydown="event.key=='Enter'&&A('t',this.value)"><br><br><button onclick="A('t',$('#t').value)">Answer</button>`,
rb=(L,k,off)=>L.map((x,i)=>`<button class=o style="margin:4px" ${off?'disabled':''} onclick="A('${k}',${i})">${E(x)}</button>`).join('');
const rc=(n,e,gen,chk)=>({n,e,init:()=>({i:0,q:gen(),sc:[0,0]}),
v:(s,c)=>{if(s.i>=s.q.length){const[a,b]=s.sc;return`<h3>${a==b?'Tie!':'🏆 '+E(c.n[a>b?0:1])+' wins!'}</h3><p>${E(c.n[0])} ${a} – ${b} ${E(c.n[1])}</p>`}
 const q=s.q[s.i],d=s.w!=null||(s.x0&&s.x1),off=s['x'+c.me],h=`<p class=m>Round ${s.i+1}/${s.q.length} · ${s.sc[0]}–${s.sc[1]}</p><h2>${E(q.q)}</h2>`;
 if(d)return h+`<p>${s.w!=null?'⚡ '+E(c.n[s.w])+' got it first':'Nobody got it'}: <b>${E(q.a)}</b></p><button onclick="A('n')">Next →</button>`;
 if(q.o)return off?h+'<p class=m>Wrong answer, you\'re locked out this round.</p>':h+rb(q.o,'o')+'<p class=m>Or type your answer:</p>'+inp;
 return h+inp+(q.h?(window.hi==s.i?'<p class=m>Options:</p>'+rb(q.h,'h',off):`<br><br><button class=o onclick="window.hi=${s.i};draw()">💡 Show options</button>`):'')},
a:(s,c,k,x)=>{const q=s.q[s.i];if(!q)return;
 if(k=='n'){if(s.w!=null||(s.x0&&s.x1)){if(s.w!=null)s.sc[s.w]++;s.i++;delete s.w;delete s.x0;delete s.x1;return 1}return}
 const ok=k=='o'?q.o[x]==q.a:k=='h'?q.h[x]==q.a:chk?chk(q,String(x)):String(x).trim().toLowerCase()==q.a.toLowerCase();
 if(ok)c.set('w',c.me,1);else if(k!='t'||q.o)c.set('x'+c.me,1)}});
