// 20 Questions: one thinks of something, the other asks yes/no questions (max 20), then makes a final guess.
reg({n:'20 Questions',e:'❓',init:()=>({r:0,w:'',log:[],q:null,gs:null,res:null}),
 v:(s,c)=>{const m=c.me,th=s.r==m,n=s.log.length,
  lg=s.log.map(([q,a],i)=>`<div><span class=m>${i+1}.</span> ${E(q)} <b>→ ${E(a)}</b></div>`).join(''),
  head=`<p class=m>${E(c.n[s.r])} is thinking of something. ${E(c.n[1-s.r])} asks yes/no questions (${n}/20).</p>`;
  if(!s.w)return th?`<p>Think of a person, animal, place or thing and type it. Only you will see it.</p><input id=t maxlength=40><br><br><button onclick="A('w',$('#t').value)">Start</button>`:`<p class=m>${E(c.n[s.r])} is picking something…</p>`;
  if(s.res)return head+lg+`<h3>${s.res=='won'?'🎉 Guessed it!':'Not this time.'}</h3><p>It was: <b>${E(s.w)}</b></p><button onclick="A('n')">Swap roles</button>`;
  if(th)return head+`<p>Your secret: <b>${E(s.w)}</b></p>`+lg+(s.q?`<p><b>${E(s.q)}</b></p>`+['Yes','No','Sometimes'].map((x,i)=>`<button style="margin:4px" onclick="A('a',${i})">${x}</button>`).join(''):s.gs?`<p>Final guess: <b>${E(s.gs)}</b></p><button onclick="A('y')">Correct ✅</button> <button class=o onclick="A('z')">Nope ❌</button>`:'<p class=m>Waiting for a question…</p>');
  return head+lg+(s.q||s.gs?'<p class=m>Waiting for an answer…</p>':`<input id=t maxlength=100 placeholder="Is it …?" onkeydown="event.key=='Enter'&&A('q',this.value)"><br><br><button onclick="A('q',$('#t').value)">Ask</button> <button class=o onclick="A('f',$('#t').value)">Final guess</button>`)},
 a:(s,c,k,x)=>{const th=s.r==c.me;x=String(x==null?'':x).trim();
  if(k=='n'){s.r=1-s.r;s.w='';s.log=[];s.q=null;s.gs=null;s.res=null;return 1}
  if(k=='w'&&th&&!s.w&&x){s.w=x;return 1}
  if(s.res||!s.w)return;
  if(k=='q'&&!th&&!s.q&&!s.gs&&x){s.q=x;return 1}
  if(k=='f'&&!th&&!s.q&&!s.gs&&x){s.gs=x;return 1}
  if(k=='a'&&th&&s.q){s.log.push([s.q,['Yes','No','Sometimes'][x]]);s.q=null;if(s.log.length>=20)s.res='lost';return 1}
  if(k=='y'&&th&&s.gs){s.res='won';return 1}
  if(k=='z'&&th&&s.gs){s.log.push(['Guess: '+s.gs,'No']);s.gs=null;if(s.log.length>=20)s.res='lost';return 1}}});
