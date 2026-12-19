# The trusted one-bit span ceiling through eight Gilbreath row erasures

The [one-bit frontier](https://github.com/eliottcassidy2000/math/blob/c5ffb5c51e08a9aafb1d6db9c366bf2621492c0c/research/gilbreath-frontier-one-bit-span-and-noisy-endpoint.md) shows that on the wheel through 19 the bit “span ≥292” replaces equality at 292 through two third-row erasures. The same replacement works through **eight** erasures. No tape with 46 even gaps in [2,10], span >292, and at most eight mismatches with the specified 43-entry row survives the wheel through 19. Therefore the two span filters give identical tapes for each possible erasure set of size at most eight. This does not let one discard the span report, change the read budget, or claim consecutive-prime realization.

Pruning is exact. The next half-gap fixes one new row entry once four gaps are known. The prefix is rejected if a wheel is filled or if putting 10 in every remaining gap cannot reach strictly above 292. First wheel vetoes at an otherwise completed tape (limit of eight mismatches, primes 3,5,7,11 imposed during search):
```
{"13:8":13046,"17:8":219,"17:7":130,"13:7":5713,"17:5":27,"19:8":209,"13:6":2239,"13:5":822,"13:4":247,"13:3":69,"13:2":10,"17:6":50,"19:5":39,"19:6":67,"19:4":19,"19:7":97,"19:3":15,"17:4":6,"19:2":4,"19:1":2,"17:3":2,"13:1":2}
```
Keys are prime:mismatch-count. In particular 19 is needed even at radius one for the assertion “no span >292”.

```js
const ref=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const d=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
const W=d(d(d(d(ref).map(x=>x/2))));
const p=[3,5,7,11,13,17,19],g=[],a=[0],v={};
let nodes=0;
function rec(s,masks,errors){
 nodes++;
 let i=g.length;
 if(i===46){
   const q=p.find(q=>new Set(a.map(z=>z%q)).size===q);
   if(!q)throw Error("span counterexample "+String(a));
   let k=q+":"+errors;v[k]=(v[k]??0)+1;return;
 }
 for(let x=1;x<=5;x++){
   let z=s+2*x;
   if(z+10*(45-i)<=292)continue;
   let n=errors+(i>=3&&d(d(d([...g.slice(-3),x])))[0]!==W[i-3]?1:0);
   if(n>8)continue;
   let next=masks.map((m,j)=>m&~(1<<(z%p[j])));
   if(!next.every(Boolean))continue;
   g.push(x);a.push(z);rec(z,next,n);a.pop();g.pop();
 }
}
rec(0,p.slice(0,4).map(q=>((1<<q)-1)^1),0);
if(nodes!==2793352)throw Error("unexpected prefix count");
console.log(v);
```
