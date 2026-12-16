# Four eleven-endpoint hits in the short-stride shift-30 scan

Extend the [twelve-endpoint exact scan](https://github.com/eliottcassidy2000/abstract-structures/blob/97694e1e601412cd68399ed263cb516c34098f7f/abstract-concepts/gilbreath-shift-thirty-first-prime-endpoint-tuples-and-interior-obstructions.md) by dropping the last protected offset 730. Below 30,030,030,000 there are exactly **four** starts at which all eleven prescribed numbers are prime. None has consecutive endpoints. The first extra prime for each row is given as a physical offset, not as a half-offset.

| Start | Number of extra primes before last endpoint | First extra offset | Also meets the twelfth endpoint? |
|---:|---:|---:|:---|
| 476,684,419 | 25 | 40 | yes |
| 2,076,675,049 | 31 | 10 | no |
| 12,358,070,173 | 30 | 94 | no |
| 13,768,675,369 | 27 | 4 | yes |

Thus exactly two of the four extend to a twelfth prime endpoint. Neither additional eleven-endpoint hit is even close to consecutiveness; the row at 12,358,070,173 realizes the first prescribed gap of 60 before failing the next. This is an exhaustive finite scan, not a bound on more distant starts. The [targeted repair of the near-miss positions](https://github.com/eliottcassidy2000/math/blob/ffdc7594b688ac633a3beb0f12430f7463e30a4c/research/gilbreath-shift-thirty-near-miss-targeted-cover-frontier.md) is a complementary search, not an edit to any of these starts.

The following standalone exact replay enumerates all 40 possible rows modulo 30,030. It checks smaller starting points directly. For the remaining starts every endpoint exceeds the small primes used to discard multiples, so the sieve cannot discard a prime endpoint. Trial division, not a probable-prime predicate, certifies all remaining results and every interior classification. The array includes every index in the advertised range.

```js
const E=[0,60,124,198,274,334,430,490,550,610,670];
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
if(rows.length!==40)throw Error("wheel");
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
if(survivors!==95||hits.join()!=="476684419,2076675049,12358070173,13768675369")throw Error("test");
for(const s of hits){
 let extra=[];for(let e=1;e<670;e++)if(!E.includes(e)&&isPrime(s+e))extra.push(e);
 console.log(s, extra.length, extra.join());
}
```
