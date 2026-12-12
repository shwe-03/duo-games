// Make 24: race to build 24 using all four numbers exactly once (+ - * / and brackets).
const P24=[[1,2,3,4,'1*2*3*4'],[2,3,4,5,'(5+3-2)*4'],[3,3,8,8,'8/(3-8/3)'],[4,4,10,10,'(10*10-4)/4'],[5,5,5,1,'5*(5-1/5)'],[6,6,6,6,'6+6+6+6'],[1,3,4,6,'6/(1-3/4)'],[3,3,7,7,'(3/7+3)*7'],[1,4,5,6,'6/(5/4-1)']],
c24=(q,x)=>{x=x.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');if(!/^[\d+\-*/().\s]+$/.test(x))return false;
 const n=(x.match(/\d+/g)||[]).map(Number).sort((a,b)=>a-b);if(n.join()!=[...q.n].sort((a,b)=>a-b).join())return false;
 try{return Math.abs(Function('"use strict";return ('+x+')')()-24)<1e-6}catch{return false}};
reg(rc('Make 24','🧮',()=>sh(P24).slice(0,6).map(([a,b,c,d,s])=>({q:'Make 24 with '+[a,b,c,d].join('  '),n:[a,b,c,d],a:s})),c24));
