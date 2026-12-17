import {reels,lines,bonusPrizes} from '../js/config.js';
import {evaluate} from '../js/paylines.js';
import {expandWilds} from '../js/reels.js';
const n=Number(process.argv[2]||1000000),bet=1,cost=lines.length;let linePay=0,scatterPay=0,bonusPay=0,hits=0,bonuses=0,max=0;
for(let i=0;i<n;i++){
 const grid=reels.map(r=>{const p=Math.floor(Math.random()*r.length);return [r[p],r[(p+1)%r.length],r[(p+2)%r.length]]});
 const result=evaluate(expandWilds(grid),bet,Array.from({length:21},(_,j)=>j));
 const sc=result.out.find(x=>x.scatter)?.amount||0;linePay+=result.total-sc;scatterPay+=sc;
 let prize=0;if(grid.slice(2).every(col=>col.includes('pyramid'))){bonuses++;prize=bonusPrizes[Math.floor(Math.random()*bonusPrizes.length)]*cost;bonusPay+=prize}
 const pay=result.total+prize;if(pay)hits++;max=Math.max(max,pay);
}
const pct=x=>(100*x/(n*cost)).toFixed(3)+'%';
console.log(`Вращений: ${n.toLocaleString('ru-RU')}`);
console.log(`RTP общий: ${pct(linePay+scatterPay+bonusPay)}`);
console.log(`Линии: ${pct(linePay)}; SCATTER: ${pct(scatterPay)}; бонус: ${pct(bonusPay)}`);
console.log(`Частота выигрыша: ${(100*hits/n).toFixed(3)}%; бонуса: ${(n/Math.max(1,bonuses)).toFixed(1)} вращений`);
console.log(`Максимальный выигрыш: ${max}`);
