// Shared helpers used by every page
const $=q=>document.querySelector(q),R=a=>a[Math.random()*a.length|0],sh=a=>[...a].sort(()=>Math.random()-.5),
E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
same=a=>String(a[0]).trim().toLowerCase()==String(a[1]).trim().toLowerCase(),
B=(i,x)=>`<button style="margin:4px" onclick="A('o',${i})">${E(x)}</button>`,
rnd=()=>1500+Math.random()*3000;
