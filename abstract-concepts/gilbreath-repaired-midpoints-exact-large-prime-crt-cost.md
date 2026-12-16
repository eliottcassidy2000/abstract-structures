# Exact auxiliary-prime cost of the repaired Gilbreath midpoints

For the [radius-two midpoint repair](https://github.com/eliottcassidy2000/abstract-structures/blob/8eee01553d0e961b4de7f833ba5da221520dd834/abstract-concepts/gilbreath-true-midpoint-probes-sharp-two-unit-repair.md) in either admissible phase of the exact cap-18 lift, force **all** repaired probes composite while keeping the marked primes. In the model using sufficiently large auxiliary primes for a CRT certificate, the exact minimum number of distinct auxiliary primes is **L−1**, where L is the number of marked points in the flat run at offset 70. There are only two short exceptions: phase 0 at L=3 costs **5**, and phase 4 at L=7 costs **8**. This is a result about the CRT certificate for named probes, not about what divisors naturally appear or about consecutive primes.

## One prime is one line

A form x+sA+c is represented by the point (s,c). A shared auxiliary prime forces the corresponding points to lie on the line x+sA+c=0 modulo q. Exclude the finitely many primes dividing any nonzero three-point determinant of these points (including marked forms), any nonzero slope difference, and all primes at most the number of points. Then a group of at least two probes can share q precisely when they lie on a rational line that contains no marked point. A singleton can always use a fresh prime: on its mod-q zero line there are fewer forbidden intersections than residues. Every safe line can use any sufficiently large nonexcluded q, and distinct line assignments combine by CRT. The [Green–Tao–Ziegler step from the midpoint card](https://github.com/eliottcassidy2000/abstract-structures/blob/8eee01553d0e961b4de7f833ba5da221520dd834/abstract-concepts/gilbreath-true-midpoint-probes-sharp-two-unit-repair.md) keeps all marks prime and all assigned probes greater than their chosen divisors.

This is the additive probe counterpart of [sharing a factor through equal normalized Collatz centers](https://github.com/eliottcassidy2000/math/blob/d4f61c71be68b98985ef3aad3f36d821d2497830/research/collatz-mask-584-forced-centers-cross-mask-reuse.md). In this model co-location on one permitted line, not simply equal offsets, is the relevant resource.

## Large L: no extra price for either end

There are L−1 interior flat probes, all on c=70. Two cannot share an auxiliary prime, since their line c=70 contains the L marked points of the flat run. So L−1 primes are necessary.

Outside this run there are exactly eleven probes and eleven marked points. The eleven probes all have c≠70 for the particular repair. Consider one such probe B. Its line to an interior flat probe can meet c=70 only at that flat probe, so it cannot hit a flat mark. Each off-run marked point forbids at most one interior slot, because it determines exactly one line with B (and a parallel line forbids zero). Thus every one of the eleven probes can share with at least L−12 interior slots. If L≥23, each has at least eleven choices; a greedy matching into distinct slots assigns all eleven. Buy one prime per flat probe, using its line to the assigned off-run probe if any. The lower bound is attained.

## Small L: exact line-cover replay

The only eligible smaller lengths are 3,11,19 in phase 0, and 7,15 in phase 4. Enumerate the safe lines from every pair of probes, plus singletons. For remaining set S and budget k, choose any uncovered probe, then try every available line covering it (subtract the probes on that line). Memoization and the surviving flat-probe lower bound are sufficient for this tiny exact calculation. All arithmetic is integer.

```js
const repair = new Map([[2,0],[11,10],[26,24],[52,52],[86,84],[116,114],
                        [140,142],[162,160],[182,184]]);
const det=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const bit=i=>1n<<BigInt(i);
function count(S){let n=0;for(;S;S&=S-1n)n++;return n;}
function minimum(phase,L){
 const C=(phase?[0,4,4,18,34,34]:[0,0,4,18,34,34]).concat(
   Array(L).fill(70),phase?[102,130,150,174,174]:[102,130,150,174,190]);
 const Q=C.slice(1).map((c,i)=>[2*i+1,repair.get((C[i]+c)/2)??c]);
 const P=C.map((c,i)=>[2*i,c]), n=Q.length;
 const T=new Set(Q.map((_,i)=>bit(i)));
 let flat=0n;
 for(let i=0;i<n;i++){
  if(Q[i][1]===70)flat|=bit(i);
  for(let j=i+1;j<n;j++){
   const a=Q[i],b=Q[j];
   if(P.some(p=>det(a,b,p)===0))continue;
   T.add(Q.reduce((S,q,u)=>det(a,b,q)===0?S|bit(u):S,0n));
  }
 }
 const lists=Q.map((_,i)=>[...T].filter(t=>t&bit(i))
                                    .sort((a,b)=>count(b)-count(a)));
 function feasible(S,k,bad){
  if(!S)return true;
  if(k<=0||count(S&flat)>k)return false;
  const key=[S,k].join("/");
  if(bad.has(key))return false;
  let options=null;
  for(let i=0;i<n;i++)if(S&bit(i)){
   const O=[...new Set(lists[i].map(t=>t&S))];
   if(options===null||O.length<options.length)options=O;
  }
  for(const t of options)if(feasible(S^t,k-1,bad))return true;
  bad.add(key);
  return false;
 }
 let k=L-1;while(!feasible(bit(n)-1n,k,new Set()))k++;
 return k;
}
for(const [phase,L,k] of [[0,3,5],[0,11,10],[0,19,18],[4,7,8],[4,15,14]])
 if(minimum(phase,L)!==k)throw Error([phase,L,k]);
```
