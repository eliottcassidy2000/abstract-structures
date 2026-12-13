# Frozen first-25 prime bank: exits versus bridges

The [first-25 atlas](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/first25_prime_pi_840_clock_20261204/README.md) records the isolated prime 43 and its first prime exit 101. The [square-sum divisor-port card](square-sum-ports-and-extremal-divisor-budget.md) suggests a stricter question: can a *single* outside prime connect an isolated port to another old label? With the first 25 prime labels frozen, the only isolated ports are 37, 43, 67. Their first prime neighbors above 97 are respectively 107, 101, 257, at roots 12, 12, 18. These are prime neighbors, not the first neighbors among arbitrary integers.

Across **all** outside primes the only two-contact bridge touching an isolated port is 37–107–89. Neither 43 nor 67 can be connected to any other old prime via a single outside prime. The finite test is exact even without an imposed cap: if an outside q meets a<b in the frozen set, then b−a=(v−u)(v+u), where a+q=u² and b+q=v². Enumerate positive factor pairs of b−a with equal parity, then q=u²−a. This says nothing about paths using two or more outside vertices, or about infinite prime neighbors.

```js
function isPrime(n){
 if(n<2)return false;
 for(let d=2;d*d<=n;d++)if(n%d===0)return false;
 return true;
}
const B=Array.from({length:98},(_,i)=>i).filter(isPrime);
const square=x=>Number.isInteger(Math.sqrt(x));
const I=B.filter(p=>B.every(q=>q===p||!square(p+q)));
const exits=I.map(p=>{
 let k=Math.ceil(Math.sqrt(p+98));
 while(!isPrime(k*k-p))k++;
 return [p,k*k-p,k];
});
const bridges=[];
for(const a of I)for(const b of B)if(a!==b){
 const x=Math.min(a,b),D=Math.abs(a-b);
 for(let s=1;s*s<D;s++)if(D%s===0&&((D/s-s)%2===0)){
   const u=(D/s-s)/2,q=u*u-x;
   if(q>97&&isPrime(q))bridges.push([a,q,b]);
 }
}
if(JSON.stringify(exits)!=="[[37,107,12],[43,101,12],[67,257,18]]"||
   JSON.stringify(bridges)!=="[[37,107,89]]")throw Error("frozen bank census");
```
