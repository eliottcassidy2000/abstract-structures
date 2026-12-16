# First two shift-30 endpoint tuples, neither consecutive

For the twelve prescribed physical offsets 0,60,124,198,274,334,430,490,550,610,670,730, the only starts below **30,030,030,000** with all twelve marked entries prime are **476,684,419** and **13,768,675,369**. In particular the first is the least start with every prescribed endpoint prime. It has exactly 25 *additional* primes in the open window, the second has 29. Already offsets 40 and 4 respectively prove that they fail consecutiveness. The result does not assert nonexistence beyond the checked range or solve Gilbreath. The eleven-endpoint task is separate.

We used all 32 legal odd starts modulo 30,030 (cap 13), not just the four that cover the most interiors at that cap. The first solution is on one of the four optimum rows (18229), the second is on the nonoptimal row 10459. The original inspiration was the [lower-tail ranking](https://github.com/eliottcassidy2000/math/blob/0c08a96f94767bf36fd675b335ba8bad7c54187f/research/littlewood-gilbreath-shift-thirty-exact-wheel-lower-tail.md). The cutoff below follows by a sound divisibility sieve and trial division for every survivor; the endpoints are not accepted merely by a probable-prime test. For k≥1 every number tested exceeds 10,000, so none of the sieve primes can accidentally remove itself. The direct loop below 30,030 handles all small exceptions. For each odd start in the range, its unique remainder and index satisfy 0≤r<30030 and 0≤k≤1000000. Thus there is no dropped end residue.

A separate, incomplete comparison screened indices 0…199999 on all 78 optimum cap-73 rows (15,600,000 starts in modulus 40729680599249024150621323470). It found 2,170 starts surviving endpoint divisibility up to 10,000 but no start surviving strong base-two tests at all twelve endpoints. The successive test counts were 442,92,19,6,1,1,0,0,0,0,0,0. The cap-73 rows come from the [pinned optimal-class routine](https://github.com/eliottcassidy2000/math/blob/c4b8e8c9540df820fd4131af70cb9c0b310d7212/research/weil-gilbreath-shift-thirty-physical-wheel-frontier-through-73.md). This larger search is restricted to those progressions and is not comparable as an exhaustive upper bound on S.

Exact replay for the exhaustive short-stride scan:
```js
const E=[0,60,124,198,274,334,430,490,550,610,670,730];
const M=30030,T=1000000;
const P=[];for(let p=2;p<=10000;p++)if(P.every(q=>q*q>p||p%q))P.push(p);
const mod=(n,p)=>(n%p+p)%p;
function isPrime(n){
 if(n<2)return false;
 if(n%2===0)return n===2;
 for(let p=3;p*p<=n;p+=2)if(n%p===0)return false;
 return true;
}
const rows=[];for(let r=1;r<M;r+=2)
 if(P.filter(p=>p<=13).every(p=>E.every(e=>(r+e)%p)))rows.push(r);
if(rows.length!==32)throw Error("wheel");
const hits=[];
for(let n=2;n<M;n++)if(E.every(e=>isPrime(n+e)))hits.push(n);
const inv=(a,p)=>{let b=1,e=p-2;for(;e;e>>=1,a=(a*a)%p)if(e&1)b=(a*b)%p;return b;};
const tail=P.filter(p=>p>13).map(p=>[p,inv(M%p,p)]);
let survivors=0;
for(const r of rows){
 const v=new Uint8Array(T+1);v.fill(1);
 for(const [p,u] of tail)for(const e of E){
   let k=mod(-u*(r+e),p);
   if(k===0)k=p;
   for(;k<=T;k+=p)v[k]=0;
 }
 for(let k=1;k<=T;k++)if(v[k]){
   const n=r+M*k;survivors++;
   if(n<M*(T+1)&&E.every(e=>isPrime(n+e)))hits.push(n);
 }
}
hits.sort((a,b)=>a-b);
if(survivors!==25||hits.join()!=="476684419,13768675369")throw Error("test");
for(const s of hits){
 let extra=[];for(let e=1;e<730;e++)if(!E.includes(e)&&isPrime(s+e))extra.push(e);
 console.log(s, extra.length, extra.join());
}
```
