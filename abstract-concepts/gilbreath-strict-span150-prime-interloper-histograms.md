# A sharp higher-order interloper obstruction for the four strict Gilbreath span-150 templates

This separates two facts: the first obstruction visible to a local wheel, and the intervening primes actually seen. The objects are the [shortest strict, wheel-admissible width-seven tapes](https://github.com/eliottcassidy2000/math/blob/7a7882e7581d93cd3d2346a8269cd3af95e70183/research/gilbreath-width-seven-sharp-wheel-admissible-span-150.md) and their reflections. This neither supplies a strict consecutive-prime collision nor bears on the special leading-prime-2 row without a separate argument.

## Exact local obstruction hypergraphs

Write A=(0,1,25,36,124,142,145,150), B=(0,1,22,40,121,144,145,150). A site h marks x+2h. A★ or B★ means h→150−h. Each tape has 62 individually admissible interloper sites out of 143: at 3,5,7 the old marks miss exactly one residue, so delete any site that would occupy this residue. Each remaining single site passes every other wheel, by the counts below and because doubling is invertible at odd primes.

For p=11 and p=13, count the missing half-offset residues and how many individually admissible sites can supply each:
  
| Tape | p | Missing residues | Multiplicities |
|---|---:|---|---|
| A | 11 | 4,5,6,8,9 | 8,6,6,6,7 |
| A | 13 | 3,4,5,6,8,9,11 | 5,5,6,4,4,6,5 |
| B | 11 | 3,4,5,6,8,9,10 | 6,8,6,6,6,7,7 |
| B | 13 | 3,5,6,8,10,11,12 | 5,6,4,4,6,5,6 |

A set of extra sites spoils p precisely when it hits every missing residue. At most seven extra sites with eight old marks cannot spoil any p≥17. Therefore **every** subset of up to four individually legal interlopers is jointly admissible on A, and the first forbidden size is five, with 12,096 sets. On B every subset of up to six is jointly admissible, and the first forbidden size is seven. At that size p=11 forbids 508,032 sets and p=13 forbids 86,400. A set hits both exactly when it picks one site per row and column of the missing-residue grid; the permanent of the matrix of candidate counts is 68, giving **594,364** distinct forbidden seven-sets. Reflection preserves these counts. The permanent is directly reproducible: create one cell per pair of missing residues, put its number of eligible h in the cell, and run the recurrence D[0]=1, D[S∪{j}]+=D[S]M[|S|,j] for j not in S.

Being able to add an interloper in all residue fields says neither that it occurs nor that it can be avoided. Likewise, the 62-site count does not determine the first genuinely joint obstruction. This is an exact modular statement, not an independence estimate.

## Independent trial-division replay through 10 billion

This is a smaller cutoff than [the 100-billion scan](https://github.com/eliottcassidy2000/math/blob/373f9e64f2b7330a63a024a93ec11d08ca0cf079/research/gilbreath-span65-joint-ordering-prime-cutoff.md); here the output gives a full interloper histogram for each orientation. The minimum counts are 5, 6, 6 and 5; the cases attaining them number 2, 3, 3 and 1 respectively.

| Tape | Start mod 210 | Eight marked primes | Counts as interlopers:frequency |
|---|---:|---:|---|
| A | 149 | 95 | 5:2, 6:3, 7:4, 8:5, 9:5, 10:9, 11:11, 12:12, 13:9, 14:12, 15:4, 16:9, 17:6, 18:2, 21:1, 22:1 |
| B | 149 | 133 | 6:3, 7:9, 8:4, 9:10, 10:16, 11:23, 12:17, 13:14, 14:12, 15:7, 16:8, 17:2, 18:4, 19:3, 20:1 |
| A★ | 181 | 111 | 6:3, 7:7, 8:4, 9:11, 10:15, 11:10, 12:19, 13:14, 14:8, 15:9, 16:5, 17:4, 20:2 |
| B★ | 181 | 104 | 5:1, 6:1, 7:5, 8:8, 9:7, 10:11, 11:16, 12:10, 13:13, 14:14, 15:7, 16:4, 17:4, 18:2, 19:1 |

The sieve discards marked multiples only for starts greater than 997; smaller starts are checked separately. For the survivors, trial division by every prime up to the square root checks all marked sites and then checks every intervening odd integer. Every intervening even integer is composite. All index products and primality arithmetic are exact in this JavaScript range.

```js
console.log(JSON.stringify((() => {
const limit=10_000_000_000, chunk=1<<20;
const A=[0,1,25,36,124,142,145,150],B=[0,1,22,40,121,144,145,150];
const shapes=[A,B,...[A,B].map(s=>s.map(h=>150-h).reverse())];
const primes=[];
for(let a=2;a*a<=limit+300;a++)if(primes.every(p=>p*p>a||a%p))primes.push(a);
const isPrime=n=>{if(n<2)return false;for(const p of primes){if(p*p>n)return true;if(n%p===0)return false;}return true;}
const wheel=primes.slice(0,168); // exactly the primes through 997
const mod=(a,m)=>((a%m)+m)%m;
const results=[];
for(const o of shapes){
 const r=Array.from({length:210},(_,i)=>i).filter(i=>o.every(h=>[2,3,5,7].every(p=>(i+2*h)%p)))[0];
 const rules=wheel.slice(4).map(p=>[p,...new Set(o.map(h=>Array.from({length:p},(_,i)=>i).find(i=>(r+210*i+2*h)%p===0)))]);
 const N=Math.floor((limit-r)/210)+1, masks=new Uint8Array(chunk);
 const hist={},examples={};let count=0,survivors=0;
 function check(x){
  if(!o.every(h=>isPrime(x+2*h)))return;
  count++;const extra=[];
  for(let h=0;h<=150;h++)if(!o.includes(h)&&isPrime(x+2*h))extra.push(h);
  hist[extra.length]=(hist[extra.length]||0)+1;
  if(!examples[extra.length])examples[extra.length]=[x,extra];
 }
 for(let x=2;x<=997;x++)check(x);
 for(let lo=0;lo<N;lo+=chunk){
  let n=Math.min(N-lo,chunk);masks.fill(0,0,n);
  for(const [p,...ks] of rules)for(const k of ks)for(let i=mod(k-lo,p);i<n;i+=p)masks[i]=1;
  for(let i=0;i<n;i++)if(!masks[i]){survivors++;const x=r+210*(lo+i);if(x>997)check(x);}
 }
 results.push({r,survivors,count,hist,examples});
}
return results;
})(), null, 2));
```

Observer: the wheel exposes which residues can coexist; the interval scan exposes all interveners. Lost mark: the entire list of *absent* intervening primes, which cannot be read off the marked tuple or its singular series. A useful next comparison is the first forbidden interloper order for longer strict templates with the same number of individually allowed sites.
