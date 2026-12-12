// Lobby page: pick a name, then create or join a room. The game itself lives on /room.
$('#nm').value=localStorage.nm||'';
$('#cd').value=(new URLSearchParams(location.search).get('c')||'').toUpperCase();
const go=c=>{localStorage.nm=$('#nm').value.trim()||'Player';sessionStorage.ok=1;location.href='/room?c='+encodeURIComponent(c)};
$('#mk').onclick=()=>go(Array.from({length:4},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random()*24|0]).join(''));
const join=()=>{const c=$('#cd').value.trim().toUpperCase();c?go(c):$('#cd').focus()};
$('#jn').onclick=join;
$('#cd').onkeydown=e=>e.key=='Enter'&&join();
$('#nm').onkeydown=e=>e.key=='Enter'&&($('#cd').value.trim()?join():$('#mk').click());
