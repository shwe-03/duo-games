// Word Scramble
const WRD=['planet','guitar','kitchen','journey','blanket','sunrise','popcorn','holiday','window','garden'];
reg(rc('Word Scramble','🔀',()=>sh(WRD).slice(0,7).map(w=>{let x;do x=sh([...w]).join('');while(x==w);return{q:x.toUpperCase(),a:w,h:sh([w,...sh(WRD.filter(y=>y!=w)).slice(0,3)])}})));
