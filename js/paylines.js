import {lines,symbols} from './config.js';
export function evaluate(grid,bet,active){
 const out=[];let total=0;
 for(const li of active){const seq=lines[li].map((row,col)=>grid[col][row]);let best=null;
  for(const key of Object.keys(symbols).filter(k=>symbols[k].pay.length)){
   let n=0;while(n<5&&(seq[n]===key||seq[n]==='idol'))n++;
   const pay=n>=2?(symbols[key].pay[n-2]||0):0;
   if(pay&&(!best||pay>best.pay))best={key,count:n,pay};
  }
  if(best){const amount=best.pay*bet;total+=amount;out.push({line:li,...best,amount})}
 }
 const scat=grid.flat().filter(s=>s==='scatter').length;
 if(scat>=3){const amount=(scat===3?2:scat===4?10:50)*bet*active.length;total+=amount;out.push({scatter:true,count:scat,amount})}
 return {total,out};
}
