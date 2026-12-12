// All 35 games: engines, content and the G list. Loaded by room.html.
/* ---------- engines ---------- */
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
const rc=(n,e,gen)=>({n,e,init:()=>({i:0,q:gen(),sc:[0,0]}),
v:(s,c)=>{if(s.i>=s.q.length){const[a,b]=s.sc;return`<h3>${a==b?'Tie!':'🏆 '+E(c.n[a>b?0:1])+' wins!'}</h3><p>${E(c.n[0])} ${a} – ${b} ${E(c.n[1])}</p>`}
 const q=s.q[s.i],d=s.w!=null||(s.x0&&s.x1),off=s['x'+c.me],h=`<p class=m>Round ${s.i+1}/${s.q.length} · ${s.sc[0]}–${s.sc[1]}</p><h2>${E(q.q)}</h2>`;
 if(d)return h+`<p>${s.w!=null?'⚡ '+E(c.n[s.w])+' got it first':'Nobody got it'}: <b>${E(q.a)}</b></p><button onclick="A('n')">Next →</button>`;
 if(q.o)return off?h+'<p class=m>Wrong answer, you\'re locked out this round.</p>':h+rb(q.o,'o')+'<p class=m>Or type your answer:</p>'+inp;
 return h+inp+(q.h?(window.hi==s.i?'<p class=m>Options:</p>'+rb(q.h,'h',off):`<br><br><button class=o onclick="window.hi=${s.i};draw()">💡 Show options</button>`):'')},
a:(s,c,k,x)=>{const q=s.q[s.i];if(!q)return;
 if(k=='n'){if(s.w!=null||(s.x0&&s.x1)){if(s.w!=null)s.sc[s.w]++;s.i++;delete s.w;delete s.x0;delete s.x1;return 1}return}
 const ok=k=='o'?q.o[x]==q.a:k=='h'?q.h[x]==q.a:String(x).trim().toLowerCase()==q.a.toLowerCase();
 if(ok)c.set('w',c.me,1);else if(k!='t'||q.o)c.set('x'+c.me,1)}});

/* ---------- content ---------- */
const WYR=['Travel the world together for a year|Build your dream home','Only eat sweet food|Only eat savory food','Know how you die|Know when you die','Be able to fly|Be invisible','Live in the mountains|Live by the beach','Relive your best day|See your future','Never use social media again|Never watch another show','A rewind button for life|A pause button'].map(x=>'Would you rather…::'+x),
TOT='Coffee|Tea,Beach|Mountains,Cats|Dogs,Morning|Night,Sweet|Salty,Movie night|Game night,Text|Call,Summer|Winter'.split(',').map(x=>'This or that?::'+x),
FAV=['Favorite movie?##Inception|Titanic|The Notebook|Toy Story','Favorite food?##Pizza|Sushi|Pasta|Tacos','Dream vacation spot?##Paris|Bali|Maldives|Tokyo','Favorite song right now?##A pop hit|An old classic|A love song|A dance track','Favorite season?##Spring|Summer|Autumn|Winter','Go-to comfort snack?##Chips|Chocolate|Ice cream|Popcorn','Favorite color?##Blue|Red|Green|Black','Best pizza topping?##Pepperoni|Mushrooms|Pineapple|Extra cheese'],
HOT=['Pineapple belongs on pizza','Cereal is a soup','Toilet paper goes over, not under','Breakfast for dinner is the best meal','A hot dog is a sandwich','Mornings beat nights','Surprises beat plans','Sequels are never better'].map(x=>'Hot take: '+x+'::Agree 👍|Disagree 👎'),
ISL=['Fire starter|Fishing rod|Hammock','Guitar|Library|Endless snacks','Sunscreen|Bug spray|Satellite phone','A boat|A tent|A chef','Best friend|Favorite pet|Phone with signal','Music|Movies|Books'].map(x=>'Desert island: you can keep one::'+x),
MND=[['Name an animal','Dog|Cat|Lion|Elephant'],['Name a fruit','Apple|Banana|Mango|Orange'],['Name a color','Red|Blue|Green|Yellow'],['Name a city','Paris|London|New York|Tokyo'],['Name a superhero','Batman|Superman|Spider-Man|Iron Man'],['Name a pizza topping','Cheese|Pepperoni|Mushroom|Olives'],['Name a number 1–10','3|5|7|10'],['Name a drink','Coffee|Tea|Water|Cola']].map(([q,x])=>q+' (say the same thing!)##'+x),
SEN=['My perfect weekend is…##Staying in|A road trip|Brunch and movies|Hiking','I feel loved when…##You hug me|You listen|We cook together|You surprise me','Something I\'m secretly proud of is…##My cooking|My career|My humor|Being kind','My most embarrassing moment was…##Tripping in public|A wrong text|Forgetting a name|Singing off-key','One thing I want us to try is…##A road trip|Dance class|Camping|Cooking class','I can\'t stop thinking about…##Food|Our next trip|Work|A song','The best part of my day is…##Morning coffee|Seeing you|Bedtime|Lunch','If I won the lottery I would first…##Travel|Buy a home|Help family|Save it'],
KNO=['Favorite season?::Spring|Summer|Autumn|Winter','Coffee or tea?::Coffee|Tea|Neither','Ideal Friday night?::Going out|Movie at home|Cooking|Gaming','Pick a vacation::Beach|City|Mountains|Road trip','Morning person?::Early bird|Night owl','Favorite cuisine?::Italian|Indian|Mexican|Japanese','Pick a pet::Dog|Cat|Fish|None','Scariest?::Spiders|Heights|Public speaking|The dark'],
CPL=['Under stress I…::Talk it out|Go quiet|Stay busy|Eat snacks','My love language::Words|Touch|Gifts|Quality time','My ideal date::Candlelit dinner|Adventure|Movie night|Picnic','My biggest pet peeve::Loud chewing|Lateness|Mess|Interrupting','In photos I…::Selfie pro|Hide from the camera|Candid only|Pose every time','My dream home::City loft|Cabin|Beach house|Farm','In an argument I…::Apologize first|Wait it out|Need space|Talk it through','A surprise $1000 goes to::Travel|Gadgets|Clothes|Savings'],
TOD={Truth:['What was your first impression of me?','What\'s your most embarrassing moment?','What\'s a secret talent you have?','What\'s the best gift you\'ve received?','What\'s your biggest fear?','What do you miss most from childhood?','Who was your first crush?','What\'s something you\'ve never told me?'],
 Dare:['Do your best impression of me','Sing the chorus of any song','Dance for 20 seconds','Talk in an accent for 2 minutes','Compliment your partner every 10 seconds for a minute','Do 10 jumping jacks','Show the last photo in your camera roll','Let your partner pick your profile picture']},
DEEP={'Next question':['What\'s a moment you felt really proud of us?','What\'s a dream you haven\'t told many people?','What does a perfect day together look like?','What\'s a memory of us you replay often?','Where do you see us in five years?','What\'s something I do that makes you feel loved?','What\'s a lesson you learned the hard way?','What are you most grateful for right now?']},
NHI=['sent a text to the wrong person','cried at a movie','faked being sick to skip something','forgot someone\'s name right after hearing it','stayed up all night','sung in public','eaten food off the floor','laughed at the wrong moment'].map(x=>'Never have I ever '+x+'::I have 🙋|Never 🙅'),
TRV=[['Capital of Australia?','Canberra','Sydney','Melbourne'],['Largest planet?','Jupiter','Saturn','Neptune'],['Chemical symbol for gold?','Au','Ag','Gd'],['Who painted the Mona Lisa?','Da Vinci','Michelangelo','Raphael'],['How many continents?','7','6','8'],['Hardest natural substance?','Diamond','Quartz','Steel'],['Fastest land animal?','Cheetah','Lion','Horse'],['Largest ocean?','Pacific','Atlantic','Indian'],['Currency of Japan?','Yen','Won','Yuan'],['Smallest prime number?','2','1','3']],
TYP=['love is in the air tonight','we make a great team','sweet dreams and cozy mornings','pack my box with five dozen liquor jugs','the quick brown fox jumps over the lazy dog','coffee tastes better with you'],
WRD=['planet','guitar','kitchen','journey','blanket','sunrise','popcorn','holiday','window','garden'],
DRW=['cat','pizza','rocket','guitar','castle','bicycle','umbrella','volcano','robot','sunflower','snowman','airplane'],
EM=['🍎','🍋','🍇','🍓','🥝','🍑','🥑','🍒'],E3=['✊','✋','✌️'];

/* ---------- the 30 games ---------- */
const G=[
grid('Tic-Tac-Toe','❌',3,3,3,0,['✕','○']),
grid('Connect Four','🔴',7,6,4,1,['🔴','🟡']),
grid('Gomoku (5 in a row)','⚫',9,9,5,0,['⚫','⚪']),
{n:'Rock Paper Scissors',e:'✊',init:()=>({h:[]}),
 v:(s,c)=>{const a=[s.p0,s.p1],d=a[0]!=null&&a[1]!=null,w=[0,1].map(p=>s.h.filter(x=>x==p).length);
  return`<p class=m>${E(c.n[0])} ${w[0]} – ${w[1]} ${E(c.n[1])}</p>`+(d?`<h1>${E3[a[0]]} vs ${E3[a[1]]}</h1><p>${a[0]==a[1]?'Draw':'🏆 '+E(c.n[(a[0]-a[1]+3)%3==1?0:1])}</p><button onclick="A('n')">Next round</button>`:a[c.me]!=null?'<p class=m>Waiting…</p>':E3.map((x,i)=>`<button class=o style="font-size:40px" onclick="A(${i})">${x}</button>`).join(' '))},
 a:(s,c,i)=>{if(i=='n'){if(s.p0!=null&&s.p1!=null){const x=s.p0,y=s.p1;s.h.push(x==y?-1:(x-y+3)%3==1?0:1);delete s.p0;delete s.p1;return 1}return}c.set('p'+c.me,i)}},
{n:'Nim 21',e:'🪨',init:()=>({k:21,t:0,w:null}),
 v:(s,c)=>`<p class=m>Take 1–3 stones. Whoever takes the last one loses.</p><h2>${'🪨'.repeat(s.k)||'—'}</h2>`+(s.w!=null?`<h3>🏆 ${E(c.n[s.w])} wins!</h3>`:`<p>${s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"}</p>`+[1,2,3].map(x=>`<button style="margin:4px" ${s.t!=c.me||x>s.k?'disabled':''} onclick="A(${x})">Take ${x}</button>`).join('')),
 a:(s,c,x)=>{if(s.t!=c.me||s.w!=null||x>s.k)return;s.k-=x;if(s.k==0)s.w=1-c.me;else s.t=1-s.t;return 1}},
{n:'Pig (dice)',e:'🎲',init:()=>({sc:[0,0],t:0,p:0,d:0}),
 v:(s,c)=>{const w=s.sc.findIndex(x=>x>=50);return`<p class=m>First to 50. Rolling a 1 loses the turn's points. Hold to bank them.</p><p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${s.sc[p]}`).join(' · ')}</p>`+(w>=0?`<h3>🏆 ${E(c.n[w])} wins!</h3>`:`<h1>${s.d?'⚀⚁⚂⚃⚄⚅'[s.d-1]:'🎲'}</h1><p>Turn points: <b>${s.p}</b> · ${s.t==c.me?'your turn':E(c.n[s.t])+"'s turn"}</p><button ${s.t!=c.me?'disabled':''} onclick="A('r')">Roll</button> <button class=o ${s.t!=c.me||!s.p?'disabled':''} onclick="A('h')">Hold</button>`)},
 a:(s,c,k)=>{if(s.t!=c.me||s.sc.some(x=>x>=50))return;
  if(k=='r'){s.d=1+Math.random()*6|0;if(s.d==1){s.p=0;s.t=1-s.t}else s.p+=s.d}
  else if(s.p){s.sc[c.me]+=s.p;s.p=0;s.d=0;if(s.sc[c.me]<50)s.t=1-s.t}return 1}},
{n:'Memory Match',e:'🃏',init:()=>({c:sh([...EM,...EM]),f:[],o:Array(16).fill(-1),t:0,sc:[0,0]}),
 v:(s,c)=>{const done=s.o.every(x=>x>=0);return`<p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${s.sc[p]}`).join(' · ')}</p><p><b>${done?(s.sc[0]==s.sc[1]?'Tie!':'🏆 '+E(c.n[s.sc[0]>s.sc[1]?0:1])+' wins!'):s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"}</b></p><div class=b style="grid-template-columns:repeat(4,1fr)">${s.c.map((x,i)=>`<button style="${s.o[i]>=0?'opacity:.45':''}" onclick="A(${i})">${s.o[i]>=0||s.f.includes(i)?x:'❔'}</button>`).join('')}</div>`},
 a:(s,c,i)=>{if(s.t!=c.me||s.f.length>=2||s.f.includes(i)||s.o[i]>=0)return;s.f.push(i);return 1},
 on:(s,c)=>{if(s.f.length==2&&s.t==c.me)setTimeout(()=>{if(S.f.length==2&&S.t==c.me){const[x,y]=S.f;if(S.c[x]==S.c[y]){S.o[x]=S.o[y]=c.me;S.sc[c.me]++}else S.t=1-S.t;S.f=[];tx({t:'s',s:S})}},1100)}},
{n:'Number Guess',e:'🔢',init:()=>({x:1+Math.random()*100|0,t:0,l:[],w:null}),
 v:(s,c)=>`<p class=m>Secret number from 1 to 100. Take turns guessing.</p>`+s.l.slice(-6).map(l=>`<div><b class=p${l[0]}>${E(c.n[l[0]])}</b>: ${l[1]} → ${l[2]}</div>`).join('')+(s.w!=null?`<h3>🏆 ${E(c.n[s.w])} got it!</h3>`:s.t==c.me?`<br><input id=t type=number onkeydown="event.key=='Enter'&&A(this.value)"><br><br><button onclick="A($('#t').value)">Guess</button>`:`<p class=m>${E(c.n[s.t])} is guessing…</p>`),
 a:(s,c,g)=>{g=+g;if(s.w!=null||s.t!=c.me||!g)return;s.l.push([c.me,g,g==s.x?'🎯':g<s.x?'higher ⬆':'lower ⬇']);if(g==s.x)s.w=c.me;else s.t=1-s.t;return 1}},
{n:'Hangman',e:'🔤',init:()=>({r:0,w:'',g:''}),
 v:(s,c)=>{if(!s.w)return c.me==s.r?`<p>Pick a secret word for ${E(c.n[1-s.r])}:</p><input id=t maxlength=14><br><br><button onclick="A('w',$('#t').value)">Set word</button>`:`<p class=m>${E(c.n[s.r])} is choosing a word…</p>`;
  const bad=[...s.g].filter(x=>!s.w.includes(x)),m=[...s.w].map(x=>s.g.includes(x)?x:'_'),won=!m.includes('_'),lost=bad.length>=6;
  return`<h1 style="letter-spacing:6px">${(lost||c.me==s.r?[...s.w]:m).join(' ')}</h1><p>Misses ${bad.length}/6 ${bad.join(' ')}</p>`+(won||lost?`<h3>${won?'Guessed it! 🎉':'Out of lives 💀'}</h3><button onclick="A('n')">Swap roles</button>`:c.me==s.r?`<p class=m>${E(c.n[1-s.r])} is guessing…</p>`:[...'abcdefghijklmnopqrstuvwxyz'].map(l=>`<button class=o style="padding:6px 10px;margin:2px" ${s.g.includes(l)?'disabled':''} onclick="A('g','${l}')">${l}</button>`).join(''))},
 a:(s,c,k,x)=>{if(k=='n'){s.r=1-s.r;s.w='';s.g='';return 1}
  if(k=='w'&&c.me==s.r&&!s.w){s.w=String(x).toLowerCase().replace(/[^a-z]/g,'');return!!s.w}
  if(k=='g'&&c.me!=s.r&&!s.g.includes(x)){s.g+=x;return 1}}},
pr('Would You Rather','🤔',WYR,1),
pr('This or That','⚖️',TOT,1),
pr('Favorites Match','⭐',FAV,1),
pr('Hot Takes','🔥',HOT,1),
pr('Desert Island','🏝️',ISL,1),
pr('Mind Meld','🧠',MND,1),
pr('Finish the Sentence','✍️',SEN,0),
kq('How Well Do You Know Me','🧐',KNO),
kq('Couple Quiz','💑',CPL),
cd('Truth or Dare','🎭',TOD),
pr('Never Have I Ever','🙈',NHI,1),
cd('Deep Questions','💭',DEEP),
{n:'Two Truths & a Lie',e:'🤥',init:()=>({r:0,st:null,l:null,g:null}),
 v:(s,c)=>{if(!s.st)return c.me==s.r?`<p>Write two truths and one lie about yourself. Tick the lie:</p>${[0,1,2].map(i=>`<div class=r style="margin:6px 0"><input type=radio name=l value=${i} ${i==2?'checked':''} style="width:auto"><input id=s${i}></div>`).join('')}<button onclick="A('s',[0,1,2].map(i=>$('#s'+i).value),+document.querySelector('[name=l]:checked').value)">Submit</button>`:`<p class=m>Waiting for ${E(c.n[s.r])}…</p>`;
  const d=s.g!=null;return`<p>Which one is ${E(c.n[s.r])}'s lie?</p>`+s.st.map((t,i)=>`<button class=o style="display:block;width:100%;margin:6px 0;text-align:left" ${c.me==s.r||d?'disabled':''} onclick="A('g',${i})">${E(t)}${d&&i==s.l?' 🤥':''}</button>`).join('')+(d?`<p><b>${s.g==s.l?'Caught!':'Fooled you!'}</b></p><button onclick="A('n')">Swap roles</button>`:'')},
 a:(s,c,k,x,y)=>{if(k=='s'&&c.me==s.r&&!s.st){s.st=x.map(t=>t.trim()||'…');s.l=y;return 1}
  if(k=='g'&&c.me!=s.r&&s.g==null){s.g=x;return 1}if(k=='n'){s.r=1-s.r;s.st=null;s.l=null;s.g=null;return 1}}},
{n:'Story Builder',e:'📖',init:()=>({l:[],t:0}),
 v:(s,c)=>`<p class=m>Take turns adding one sentence.</p><div style="line-height:1.8">${s.l.map(x=>`<span class=p${x[0]}>${E(x[1])}</span>`).join(' ')||'<i class=m>Start the story…</i>'}</div>`+(s.t==c.me?`<br><input id=t placeholder="Your sentence" onkeydown="event.key=='Enter'&&A(this.value)"><br><br><button onclick="A($('#t').value)">Add</button>`:`<p class=m>${E(c.n[s.t])} is writing…</p>`),
 a:(s,c,x)=>{if(s.t!=c.me||!String(x).trim())return;s.l.push([c.me,String(x).trim()]);s.t=1-s.t;return 1}},
{n:'Word Chain',e:'🔗',init:()=>({l:[],t:0,w:null}),
 v:(s,c)=>{const p=s.l.at(-1);return`<p class=m>Each word starts with the last letter of the previous one. No repeats.</p><p>${s.l.map(x=>E(x)).join(' → ')||'<i class=m>Say any word to begin</i>'}</p>`+(s.w!=null?`<h3>🏆 ${E(c.n[s.w])} wins!</h3>`:s.t==c.me?`<p>${p?'Start with <b>'+p.at(-1)+'</b>':''}</p><input id=t autocomplete=off onkeydown="event.key=='Enter'&&A('w',this.value)"><br><br><button onclick="A('w',$('#t').value)">Add word</button> <button class=o onclick="A('q')">I'm stuck</button>`:`<p class=m>${E(c.n[s.t])} is thinking…</p>`)},
 a:(s,c,k,x)=>{if(s.w!=null||s.t!=c.me)return;if(k=='q'){s.w=1-c.me;return 1}
  x=String(x||'').toLowerCase().replace(/[^a-z]/g,'');const p=s.l.at(-1);if(x.length<2)return;
  if(p&&x[0]!=p.at(-1))return alert('Must start with "'+p.at(-1)+'"');if(s.l.includes(x))return alert('Already used!');
  s.l.push(x);s.t=1-s.t;return 1}},
rc('Math Duel','➗',()=>Array.from({length:7},()=>{const a=2+Math.random()*10|0,b=2+Math.random()*10|0,o=R(['+','-','×']);const v=o=='+'?a+b:o=='-'?a-b:a*b;return{q:`${a} ${o} ${b}`,a:String(v),h:sh([v,v+1,v-2,v+3]).map(String)}})),
rc('Trivia Duel','🏆',()=>sh(TRV).slice(0,8).map(([q,a,...w])=>({q,a,o:sh([a,...w])}))),
{n:'Reaction Test',e:'⚡',init:()=>({i:0,id:Date.now(),d:rnd(),h:[]}),
 v:(s,c)=>{const r=[s.r0,s.r1],w=[0,1].map(p=>s.h.filter(x=>x==p).length),sc=`${E(c.n[0])} ${w[0]} – ${w[1]} ${E(c.n[1])}`;
  if(s.i>=5)return`<h3>${w[0]==w[1]?'Tie!':'🏆 '+E(c.n[w[0]>w[1]?0:1])+' wins!'}</h3><p>${sc}</p>`;
  if(r[0]!=null&&r[1]!=null)return`<p class=m>Round ${s.i+1}/5 · ${sc}</p>${[0,1].map(p=>`<p><b class=p${p}>${E(c.n[p])}</b>: ${r[p]<0?'false start':r[p]+' ms'}</p>`).join('')}<button onclick="A('n')">Next →</button>`;
  return`<p class=m>Round ${s.i+1}/5 · ${sc}</p><p>Tap the moment it turns green. Too early is a false start.</p><button onclick="A('t')" ${r[c.me]!=null?'disabled':''} style="width:100%;height:160px;font-size:24px;background:${window.go?'#1fb86a':'#7a6f96'}">${r[c.me]!=null?'Waiting…':window.go?'TAP!':'Wait…'}</button>`},
 a:(s,c,k)=>{if(k=='n'){if(s.r0!=null&&s.r1!=null){const x=s.r0,y=s.r1;s.h.push(x<0&&y<0?-1:x<0?1:y<0?0:x==y?-1:x<y?0:1);delete s.r0;delete s.r1;s.i++;s.d=rnd();return 1}return}
  if(s['r'+c.me]==null)c.set('r'+c.me,window.go?Math.round(performance.now()-window.go):-1)},
 on:(s,c)=>{const k=s.id+'.'+s.i;if(s.i>=5||s['r'+c.me]!=null||window.tid==k)return;window.tid=k;window.go=0;
  setTimeout(()=>{if(S&&S.i==s.i&&S['r'+c.me]==null){window.go=performance.now();draw()}},s.d)}},
rc('Typing Race','⌨️',()=>sh(TYP).slice(0,5).map(q=>({q,a:q}))),
rc('Word Scramble','🔀',()=>sh(WRD).slice(0,7).map(w=>{let x;do x=sh([...w]).join('');while(x==w);return{q:x.toUpperCase(),a:w,h:sh([w,...sh(WRD.filter(y=>y!=w)).slice(0,3)])}})),
{n:'Draw & Guess',e:'🎨',init:()=>{const w=R(DRW);return{r:0,w,o:ch(w),st:[],ok:null}},
 v:(s,c)=>{const dr=c.me==s.r;return`<p>${dr?'Draw: <b>'+s.w+'</b>':'<b class=p'+s.r+'>'+E(c.n[s.r])+'</b> is drawing. Guess it!'}</p><canvas id=cv width=400 height=400></canvas>`+(s.ok?`<h3>🎉 ${E(c.n[s.ok-1])} got it: ${s.w}</h3><button onclick="A('n')">Swap & next</button>`:dr?'<p class=m>Lift your finger to send each stroke.</p>':`<br><input id=t placeholder="Your guess" onkeydown="event.key=='Enter'&&A('g',this.value)"><br><br><button onclick="A('g',$('#t').value)">Guess</button><p class=m>Stuck? Pick one:</p>${s.o.map(x=>`<button class=o style="margin:4px" onclick="A('g','${x}')">${x}</button>`).join('')}`)},
 a:(s,c,k,x)=>{if(k=='n'){s.r=1-s.r;s.w=R(DRW);s.o=ch(s.w);s.st=[];s.ok=null;return 1}
  if(k=='g'&&c.me!=s.r&&!s.ok){if(String(x).trim().toLowerCase()==s.w){s.ok=c.me+1;return 1}alert('Nope, try again!')}},
 on:(s,c)=>{const cv=$('#cv');if(!cv)return;const x=cv.getContext('2d');x.lineWidth=5;x.lineCap=x.lineJoin='round';x.strokeStyle='#241a3d';
  s.st.forEach(a=>{x.beginPath();a.forEach(([u,v],i)=>i?x.lineTo(u,v):x.moveTo(u,v));x.stroke()});
  if(c.me!=s.r||s.ok)return;let cur=null;const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*400/r.height]};
  cv.onpointerdown=e=>{cur=[pt(e)];cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!cur)return;cur.push(pt(e));x.beginPath();x.moveTo(...cur.at(-2));x.lineTo(...cur.at(-1));x.stroke()};
  cv.onpointerup=()=>{if(cur){S.st.push(cur);cur=null;tx({t:'s',s:S})}}}},
{n:'Dots & Boxes',e:'🔲',init:()=>({e:Array(40).fill(-1),o:Array(16).fill(-1),t:0,sc:[0,0]}),
 v:(s,c)=>{const g=Array(9).fill(0).map((_,i)=>i%2?'1fr':'12px').join(' '),done=s.o.every(x=>x>=0),col=x=>x<0?'var(--ln)':x?'var(--b)':'var(--a)';let h='';
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){
   if(i%2==0&&j%2==0)h+='<i style="background:var(--mu);border-radius:50%"></i>';
   else if(i%2==0){const k=i/2*4+(j-1)/2;h+=`<i onclick="A(${k})" style="background:${col(s.e[k])};cursor:pointer;margin:4px 0"></i>`}
   else if(j%2==0){const k=20+(i-1)/2*5+j/2;h+=`<i onclick="A(${k})" style="background:${col(s.e[k])};cursor:pointer;margin:0 4px"></i>`}
   else{const o=s.o[(i-1)/2*4+(j-1)/2];h+=`<i style="display:flex;align-items:center;justify-content:center;font-weight:600" class=p${o}>${o<0?'':E(c.n[o][0])}</i>`}}
  return`<p class=m>Draw a line. Complete a box to score and go again.</p><p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${s.sc[p]}`).join(' · ')}</p><p><b>${done?(s.sc[0]==s.sc[1]?'Tie!':'🏆 '+E(c.n[s.sc[0]>s.sc[1]?0:1])+' wins!'):s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"}</b></p><div style="display:grid;aspect-ratio:1;max-width:360px;grid-template-columns:${g};grid-template-rows:${g}">${h}</div>`},
 a:(s,c,k)=>{if(s.t!=c.me||s.e[k]>=0)return;s.e[k]=c.me;let g=0;
  for(let r=0;r<4;r++)for(let q=0;q<4;q++){const b=r*4+q;if(s.o[b]<0&&[b,b+4,20+r*5+q,21+r*5+q].every(x=>s.e[x]>=0)){s.o[b]=c.me;s.sc[c.me]++;g++}}
  if(!g)s.t=1-s.t;return 1}},
{n:'Reversi',e:'⚪',init:()=>{const b=Array(64).fill(-1);b[27]=b[36]=1;b[28]=b[35]=0;return{b,t:0,w:null}},
 v:(s,c)=>{const n=[0,1].map(p=>s.b.filter(x=>x==p).length),ok=s.w==null&&s.t==c.me?mv(s.b,c.me):[];
  return`<p>${[0,1].map(p=>`<b class=p${p}>${E(c.n[p])}</b> ${['⚫','⚪'][p]} ${n[p]}`).join(' · ')}</p><p><b>${s.w==null?(s.t==c.me?'Your turn':E(c.n[s.t])+"'s turn"):s.w==2?'Draw!':'🏆 '+E(c.n[s.w])+' wins!'}</b></p><div class=b style="grid-template-columns:repeat(8,1fr)">${s.b.map((x,i)=>`<button onclick="A(${i})">${x<0?(ok.includes(i)?'<span class=m>•</span>':''):['⚫','⚪'][x]}</button>`).join('')}</div>`},
 a:(s,c,i)=>{if(s.w!=null||s.t!=c.me||s.b[i]>=0)return;const f=fl(s.b,i,c.me);if(!f.length)return;
  s.b[i]=c.me;f.forEach(j=>s.b[j]=c.me);const o=1-c.me;
  if(mv(s.b,o).length)s.t=o;else if(!mv(s.b,c.me).length){const n=[0,1].map(p=>s.b.filter(x=>x==p).length);s.w=n[0]==n[1]?2:n[0]>n[1]?0:1}return 1}},
{n:'Battleship',e:'🚢',init:()=>({f:[fleet(),fleet()],m:[Array(49).fill(-1),Array(49).fill(-1)],t:0,w:null}),
 v:(s,c)=>{const o=1-c.me,mine=s.f[c.me].flat(),sunk=s.f[o].filter(x=>x.every(i=>s.m[c.me][i]==1)).length,
  cell=(x,i)=>`<button ${s.t!=c.me||s.w!=null||x>=0?'disabled':''} style="${x>=0?'opacity:1':''}" onclick="A(${i})">${x==1?'💥':x==0?'•':''}</button>`;
  return`<p><b>${s.w!=null?'🏆 '+E(c.n[s.w])+' wins!':s.t==c.me?'Your turn: fire!':E(c.n[s.t])+"'s turn"}</b></p><p class=m>Enemy fleet · ships sunk ${sunk}/4</p><div class=b style="grid-template-columns:repeat(7,1fr)">${s.m[c.me].map(cell).join('')}</div><p class=m>Your fleet</p><div class=b style="grid-template-columns:repeat(7,1fr);max-width:240px">${s.m[o].map((x,i)=>`<button disabled style="opacity:1;font-size:14px">${x==1?'💥':mine.includes(i)?'🚢':x==0?'•':''}</button>`).join('')}</div>`},
 a:(s,c,i)=>{if(s.t!=c.me||s.w!=null||s.m[c.me][i]>=0)return;const o=1-c.me;s.m[c.me][i]=s.f[o].flat().includes(i)?1:0;
  if(s.f[o].flat().every(j=>s.m[c.me][j]==1))s.w=c.me;else s.t=o;return 1}},
{n:'Tap Battle',e:'👆',init:()=>({id:0}),
 v:(s,c)=>{const r=[s.t0,s.t1];
  if(r[0]!=null&&r[1]!=null)return`<h3>${r[0]==r[1]?'Tie!':'🏆 '+E(c.n[r[0]>r[1]?0:1])+' wins!'}</h3>`+[0,1].map(p=>`<p><b class=p${p}>${E(c.n[p])}</b>: ${r[p]} taps</p>`).join('')+`<button onclick="A('s')">Rematch</button>`;
  if(!s.id)return`<p class=m>Tap as fast as you can for 10 seconds. A 3-second countdown starts on both screens.</p><button onclick="A('s')">Start</button>`;
  if(r[c.me]!=null)return`<p class=m>Done: ${r[c.me]} taps. Waiting for ${E(c.n[1-c.me])}…</p>`;
  return window.tr?`<p>Time left: <b id=tl>10</b>s</p><button id=tb onclick="window.cnt++;this.textContent=window.cnt" style="width:100%;height:180px;font-size:48px">${window.cnt}</button>`:'<h2>Get ready…</h2>'},
 a:(s,c)=>{s.id=Date.now();delete s.t0;delete s.t1;return 1},
 on:(s,c)=>{if(!s.id||window.tk==s.id)return;window.tk=s.id;window.cnt=0;window.tr=0;
  setTimeout(()=>{window.tr=1;const end=performance.now()+10000;draw();
   const iv=setInterval(()=>{const l=Math.ceil((end-performance.now())/1000),e=$('#tl');if(e)e.textContent=Math.max(l,0);if(l<=0){clearInterval(iv);window.tr=0;c.set('t'+c.me,window.cnt)}},150)},3000)}},
{n:'Simon Duel',e:'🎵',init:()=>({seq:[],t:0,w:null}),
 v:(s,c)=>{const K=['🔴','🟢','🔵','🟡'],pr=window.pr||[],done=pr.length==s.seq.length;
  if(s.w!=null)return`<h3>🏆 ${E(c.n[s.w])} wins!</h3><p>Longest sequence: ${s.seq.length}</p>`;
  if(s.t!=c.me)return`<p class=m>Sequence length ${s.seq.length}</p><p>${E(c.n[s.t])} is repeating it…</p>`;
  if(window.sw)return`<p class=m>Memorize!</p><h1>${s.seq.map(i=>K[i]).join(' ')}</h1>`;
  return`<p>${done?'Now add one new color to the sequence:':'Repeat the sequence ('+pr.length+'/'+s.seq.length+')'}</p><div class=r>${K.map((k,i)=>`<button class=o style="font-size:34px" onclick="A('c',${i})">${k}</button>`).join('')}</div>`},
 a:(s,c,k,i)=>{if(s.w!=null||s.t!=c.me||window.sw)return;const pr=window.pr||(window.pr=[]);
  if(pr.length==s.seq.length){s.seq.push(i);s.t=1-s.t;return 1}
  if(i!=s.seq[pr.length]){s.w=1-c.me;return 1}pr.push(i);draw()},
 on:(s,c)=>{const k=s.seq.length+'.'+s.t;if(window.sk==k)return;window.sk=k;window.pr=[];window.sw=0;
  if(s.t==c.me&&s.seq.length&&s.w==null){window.sw=1;setTimeout(()=>{window.sw=0;draw()},800+500*s.seq.length);draw()}}}
];
const ch=w=>sh([w,...sh(DRW.filter(x=>x!=w)).slice(0,3)]);
// helpers for Reversi and Battleship
const fl=(b,i,p)=>{const r=i/8|0,c=i%8,o=[];for(const dx of[-1,0,1])for(const dy of[-1,0,1]){if(!dx&&!dy)continue;let x=c+dx,y=r+dy;const t=[];
 while(x>=0&&x<8&&y>=0&&y<8&&b[y*8+x]==1-p){t.push(y*8+x);x+=dx;y+=dy}
 if(t.length&&x>=0&&x<8&&y>=0&&y<8&&b[y*8+x]==p)o.push(...t)}return o},
mv=(b,p)=>b.map((v,i)=>v<0&&fl(b,i,p).length?i:-1).filter(i=>i>=0),
fleet=()=>{const u=new Set(),f=[];for(const L of[4,3,3,2])for(;;){const h=Math.random()<.5,x=Math.random()*(h?8-L:7)|0,y=Math.random()*(h?7:8-L)|0,c=Array.from({length:L},(_,i)=>h?y*7+x+i:(y+i)*7+x);
 if(c.some(i=>u.has(i)))continue;c.forEach(i=>u.add(i));f.push(c);break}return f};

