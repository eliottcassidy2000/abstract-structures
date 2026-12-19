# A periodic span bit can retain the twelve-read Gilbreath optimum

The [monotone span tests](https://github.com/eliottcassidy2000/math/blob/e53ecfd3e18b5f8e0ab9cc7ec5a7919125dffbfe/research/littlewood-gilbreath-upper-span-test-thirteen-reads.md) need at least 13 noiseless reads on the 7-wheel. An [interval bit](https://github.com/eliottcassidy2000/math/blob/d8899fb891b860a0f524138c96a2a61b2d005a0c/research/erdos-gilbreath-optimal-twelve-banks-span-windows.md) can attain 12. A different design, allowed to be periodic, also needs only twelve reads: use the trusted bit **span ≡292 mod 13**. **Thirteen is the smallest possible period** for any Boolean function of span that retains the twelve-read optimum, whether or not the function marks just one residue. At a fixed period the class containing 292 is unavoidable; assigning that class alone is the most selective possible.

The eight exact-span optimal banks are listed in the [reconfiguration replay](https://github.com/eliottcassidy2000/math/blob/d24163840b996b6e94503253fc2007ba1c626e18/research/weil-gilbreath-trusted-span-reconfiguration-two-spares.md). Every twelve-read bank that works after coarsening span must be one of these eight, since exact span is a stronger requirement on possible tapes. In their order, the least working periods are **13,13,13,21,21,13,21,21**. Noiseless adaptive reading gives no smaller period at budget twelve: the two target tapes give the same reports, so their accepting path is already a fixed bank. This is a classification of finite integer tapes passing the 7-wheel, not consecutive-prime realization.

The general finite criterion: list all rival spans for a bank, subtract 292 and take the nonzero absolute values. The forbidden periods are precisely the divisors ≥2 of the resulting differences. The following lists include the two correct tapes at 292; every other span is a rival. This gives every accepted period, not just the minimum.
```
1: 282,284,292,294,296,300,302,304,306,310,312,314,316,320,322,324,330
2: 256,258,268,270,272,274,276,278,280,282,284,286,288,290,292,294,296,300,302,304,306,310,312,314,316,320,322,324,330
3: 282,284,292,294,296,300,302,304,306,310,312,314,316,320,322,324,330
4: 240,246,248,254,256,258,260,262,264,266,268,270,272,274,276,278,280,282,284,286,288,290,292,294,296,298,300,302,304,306,308,310,312,314,316,318,320,322,324,330
5: 254,256,258,260,262,264,266,268,270,272,274,276,278,280,282,284,286,288,290,292,294,296,300,302,304,306,308,310,312,314,316,318,320,322,324,330
6: 256,258,268,270,272,274,276,278,280,282,284,286,288,290,292,294,296,300,302,304,306,310,312,314,316,320,322,324,330
7: 246,248,252,254,256,258,260,264,266,268,270,272,274,276,278,280,282,284,286,288,290,292,294,296,298,300,302,304,306,308,310,312,314,316,318,320,322,324,330
8: 254,256,258,260,264,266,268,270,272,274,276,278,280,282,284,286,288,290,292,294,296,300,302,304,306,308,310,312,314,316,318,320,322,324,330
```

The periodic bit also changes the routing problem. At period 13 the four surviving optimal banks form the path 3–1–2–6 by exchanging one read. Exactly one spare is enough to connect its 12-read endpoints by individual adds/drops. Period 21 restores all eight optimal banks. One spare cannot cross between the path and square; two suffice. Starting at bank 1, the same exact-span bridge `+18 +23 −16 +29 −14 −26` reaches bank 4 under the period-21 filter. The full route was also checked for all 28 pairs using destination-only additions and source-only deletions; the diameter stays 12.

Archive transfers: [Lucas summand geometry](https://github.com/eliottcassidy2000/math/blob/e992a76d60dac6308eecc55ff4983922f50751b4/07-reflections/lucas-summand-graph-zeckendorf-geometry.md) keeps the actual gap in the two-part representation, rather than porting only the total; here retain the signed difference from 292 before taking divisors. [Factorial moment determinacy](https://github.com/eliottcassidy2000/math/blob/ad710b12eec901f165767e7a4c10b468bec8874c/05-knowledge/hypotheses/HYP-9076-factorial-conjecture-is-a-moment-determinacy-question.md) warns that the sufficient observer depends on the realization class; the valid moduli differ across the eight banks. [Square-sum arrival read heads](https://github.com/eliottcassidy2000/math/blob/2791e01b1047eb08296cadd03eaa0fb10b0a3edd/05-knowledge/results/session172_memory_dynamics_20261103/squares/NOTE.md) recover a contextual response from marked inputs; here a whole span histogram similarly predicts every periodic test, whereas declaring one span valid does not.

## Replay

```js
const W=[3,3,3,2,1,1,0,0,0,0,1,1,2,1,0,0,0,0,1,0,0,0,0,3,3,3,3,3,3,0,0,3,3,3,3,0,3,3,0,0,0,0,3];
const B=[[1,10,12,14,15,16,26,28,31,34,38,42],[1,10,12,14,15,16,26,30,31,34,38,42],[1,10,12,14,16,19,26,28,31,34,38,42],[1,10,12,15,18,23,28,29,31,34,38,42],[1,10,12,18,19,23,28,29,31,34,38,42],[2,10,12,14,15,16,26,30,31,34,38,42],[2,10,12,15,18,23,28,29,31,34,38,42],[2,10,12,18,19,23,28,29,31,34,38,42]];
const T=new Uint8Array(1296);
const d=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++)for(let x=1;x<=5;x++)
 T[216*a+36*b+6*c+x]=d(d(d([a,b,c,x])))[0];
function hist(bank,accept=()=>true){
 const K=new Set(bank),C={};
 function go(i,h,s,m,n,o){
  if(i===46){if(accept(s))C[s]=(C[s]??0)+1;return}
  for(let x=1;x<=5;x++){
   if(i>=3&&K.has(i-3)&&T[h*6+x]!==W[i-3])continue;
   let z=s+2*x,M=m|(1<<(z%3)),N=n|(1<<(z%5)),O=o|(1<<(z%7));
   if(M===7||N===31||O===127)continue;
   go(i+1,(h*6+x)%216,z,M,N,O);
  }
 }
 go(0,0,0,1,1,1);return C;
}
const H=B.map(b=>hist(b));
const ok=(h,q)=>Object.entries(h).reduce((a,[s,k])=>a+((Number(s)-292)%q===0?k:0),0)===2;
const min=H.map(h=>Array.from({length:60},(_,i)=>i+2).find(q=>ok(h,q)));
if(String(min)!=="13,13,13,21,21,13,21,21"||!H.every(h=>ok(h,21)))throw Error("period census");
const M=new Set(B[0]);
for(const x of [18,23,-16,29,-14,-26]){
 if(x>0)M.add(x);else M.delete(-x);
 if(M.size>14||!ok(hist([...M]),21))throw Error("bad bridge");
}
if(String([...M].sort((a,b)=>a-b))!==String(B[3]))throw Error("wrong destination");
console.log(H.map(h=>Object.keys(h)));
```
