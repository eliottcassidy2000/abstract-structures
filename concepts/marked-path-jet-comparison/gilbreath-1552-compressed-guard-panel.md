# The span-1,552 layout: a 52-prime guard panel

For the [shortest free placement](https://github.com/eliottcassidy2000/abstract-structures/blob/7d783c047a015fbad1e9b1b22e2a5af28cb103ce/concepts/marked-path-jet-comparison/gilbreath-eight-drift-five-charts-sharp-free-placement.md), a wheel phase covers 588 of the 705 holes. The following panel covers the remaining 117 using **52 additional primes through 1,619** without hitting any kept offset. The same named phase requires **at least 40 additional primes**: for each eligible prime not already in the wheel, upper-bound its coverage by the single safe residue hitting the most surviving holes; even the 39 largest such capacities sum to less than 117. Primes greater than 1,552 cover at most one each, so only finitely many capacities need calculation. This does not optimize across phases. It also does not prove simultaneous primality.

The disjointness hypothesis is automatic for simultaneous consecutive-prime occurrences beyond the wheel-prime exceptions. The grid condition makes 42 the only possible positive overlap shift; offset 22 of the second chart would land at 64 in the first, which is always an omitted site. The charts therefore cannot overlap.

```js
const {P,roots,order,phase,panel}={"P":[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71],"roots":[0,126,378,546,756,840,1176,1470],"order":"34615027","phase":[1,1,1,1,5,6,7,14,8,2,17,27,37,27,14,49,19,59,44,46],"panel":[[73,58],[89,66],[97,31],[101,96],[103,69],[107,72],[79,60],[83,54],[109,37],[113,41],[127,26],[131,73],[137,82],[173,147],[179,161],[197,89],[211,202],[139,107],[149,124],[151,140],[157,153],[163,137],[167,143],[181,145],[191,186],[193,92],[199,81],[223,192],[227,206],[233,199],[251,120],[269,149],[277,76],[281,71],[311,274],[349,9],[383,71],[397,232],[509,119],[541,351],[1553,1223],[1559,1163],[1567,1135],[1571,791],[1579,777],[1583,665],[1597,657],[1601,529],[1607,527],[1609,361],[1613,313],[1619,173]]};
const kept=roots.flatMap((a,i)=>[0,22,30,52,60,82,...[0,1,2].map(h=>10+30*h+2*(+order[i]>>h&1))].map(t=>a+t));
const holes=Array.from({length:777},(_,i)=>2*i).filter(i=>!kept.includes(i));
const live=holes.filter(h=>P.every((p,i)=>(phase[i]+h)%p));
function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}
if(holes.length!==705||live.length!==117||P.some((p,i)=>kept.some(h=>(h+phase[i])%p===0)))throw Error("base");
if(panel.length!==52||new Set(panel.map(([p])=>p)).size!==52||panel.some(([p,r])=>!prime(p)||P.includes(p)||kept.some(h=>(h+r)%p===0))||live.some(h=>panel.every(([p,r])=>(h+r)%p!==0)))throw Error("guards");
const caps=Array(40).fill(1);
for(let p=73;p<=1552;p++)if(prime(p)){
 const bad=new Set(kept.map(h=>h%p)),cnt=Array(p).fill(0);
 for(const h of live)if(!bad.has(h%p))cnt[h%p]++;
 caps.push(Math.max(...cnt));
}
caps.sort((a,b)=>b-a);
if(caps.slice(0,39).reduce((a,b)=>a+b,0)>=live.length)throw Error("capacity");
```
