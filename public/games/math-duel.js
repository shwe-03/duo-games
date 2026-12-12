// Math Duel
reg(rc('Math Duel','➗',()=>Array.from({length:7},()=>{const a=2+Math.random()*10|0,b=2+Math.random()*10|0,o=R(['+','-','×']);const v=o=='+'?a+b:o=='-'?a-b:a*b;return{q:`${a} ${o} ${b}`,a:String(v),h:sh([v,v+1,v-2,v+3]).map(String)}})));
