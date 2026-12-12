// Chat panel: right side on wide screens, slide-up panel on phones.
// It lives outside #app, so game redraws never touch it (no lost text or scroll).
let unread=0;
const cmq=matchMedia('(max-width:900px)'),cbox=$('#chat'),clog=$('#msgs'),cbadge=()=>$('#ct').textContent='💬 Chat'+(unread?' ('+unread+')':'');
function chatAdd(m,quiet){
 const mine=m.p==me;
 clog.insertAdjacentHTML('beforeend',`<div class="msg ${mine?'me':'th'}">${mine?'':`<div class="who">${E(pl[m.p]?pl[m.p].n:'Partner')}</div>`}${E(m.x)}</div>`);
 clog.scrollTop=clog.scrollHeight;
 if(!quiet&&!mine&&cmq.matches&&!cbox.classList.contains('open')){unread++;cbadge()}}
function chatHist(l){clog.innerHTML='';l.forEach(m=>chatAdd(m,1))}
$('#cf').onsubmit=e=>{e.preventDefault();const i=$('#ci'),x=i.value.trim();if(x){tx({t:'c',x});i.value=''}};
document.querySelectorAll('#qr button').forEach(b=>b.onclick=()=>tx({t:'c',x:b.textContent}));
$('#ct').onclick=()=>{cbox.classList.toggle('open');if(cbox.classList.contains('open')){unread=0;$('#ci').focus();clog.scrollTop=clog.scrollHeight}cbadge()};
