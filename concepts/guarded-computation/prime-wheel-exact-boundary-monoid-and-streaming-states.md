# A shared prime-wheel phase has two different exact state counts

This extends the [six-state mod-3 boundary record](https://github.com/eliottcassidy2000/abstract-structures/blob/1ccf6d35897f089660f486829ec862ead165acc6/concepts/guarded-computation/collatz-square-class-coset-and-gilbreath-phase-composition.md) to any squarefree odd wheel. For the joint mod-3/mod-5 phase there are **216** exact block records but only **46** states for a left-to-right admissibility scan. These are arithmetic wheel records, not a proof about consecutive primes or the unbounded Gilbreath wedge.

## Block records

For one prime p, let t be the total gap residue and F the negatives of the prefix sums, including the empty and whole prefixes. The possible input residues are D=F_p∖F; eligible inputs travel by x↦x+t. A nonzero relation is precisely a pair (t,D) with D nonempty and avoiding 0 and −t. Every such pair is realized: visit its forbidden prefix residues starting at 0 and finish at t, returning to 0 if necessary. Difference gaps may always be lifted to positive representatives. All empty relations merge to one absorbing zero. Therefore the number of nonzero single-prime records is
```
R(p) = (2^(p−1)−1) + (p−1)(2^(p−2)−1).
```
For a wheel M, pad each component word with zero-residue steps to a common length and apply CRT step by step. So the exact block count is 1+∏ R(p), with a single global empty relation. Distinct records can be separated in a two-sided context: use singleton relations to enter one chosen input and to demand one chosen output. This is why the distinction matters when merging cones or blocks rather than scanning once from the left.

## Streaming states

A left-to-right scan only needs the product of the **current** possible-prime-residue sets. The starting residues and the total displacement can be discarded. Every nonempty set of nonzero residues is reachable per prime with t=0; CRT makes those choices independent across primes. If two states differ, append a suffix with singleton admissible starting phase in each component, choosing a phase tuple in one product but not the other. Thus the minimal one-sided state count is
```
1 + ∏ (2^(p−1)−1).
```
For p=3,5 this gives 216 compositional records versus 46 streaming states. The distinction is the same one encountered in the [Collatz shared-digit check](https://github.com/eliottcassidy2000/math/blob/9eea732e7156c29d07722866a385f3e02186ab9b/research/collatz-common-exponent-shared-digit-tree-and-cycle-tests.md): discard a register only after specifying what future composition must still be possible.

## Sharp generating cap

A gap alphabet generates all records iff it contains a step for **every one-prime nonzero residue**, with zero residue at every other prime. Sufficiency follows by generating each local word with its private steps. For necessity, ask for the block that is the identity at every other prime and has forbidden prefix set exactly {0,t} (with sign convention on prefixes) and displacement t at the chosen prime. All other prime prefixes must remain zero. The first step reaching t at the chosen prime must be the stated private step.

If p_max is the largest prime of M, the least uniform maximum gap allowing all records is M−M/p_max with arbitrary positive gaps, 2M−2M/p_max with positive even gaps only, and 2M−M/p_max with positive odd gaps only. Indeed for prime p the private representatives are multiples of M/p, and the largest required local multiplier is respectively p−1, 2p−2, or 2p−1. At mod 15 these sharp caps are **12, 24, 27**. For example, if half-gaps must all be even and at most 12, there are only 187 reachable block relations and 39 one-sided states, not the full 216 and 46. That is a finite-alphabet reduction, not a uniform prime-gap restriction.

## Exact mod-15 replay

For each cap the output triple counts reachable records, minimal one-sided states, and maximum length of a shortest representative. Partition refinement is standard: classes start as accepted/rejected and split by the vector of successor classes. All numbers below come from the prefix-prime phase constraint alone, without using folded values.
```js
function census(P,C,mode){
 let unit=0;for(let r=0;r<P;r++)if(r%3&&r%5)unit|=1<<r;
 const G=Array.from({length:C},(_,i)=>i+1).filter(a=>mode===0||a%2===mode%2);
 const S=[[0,unit,0]],seen=new Map([[unit*P,0]]),H=[1];let T=[];
 for(let i=0;i<S.length;i++){T.push([]);const [x,m,d]=S[i];for(let g of G){const n=(x+g)%P;let u=0;for(let r=0;r<P;r++)if((m>>r&1)&&(unit>>((r+n)%P)&1))u|=1<<r;
 const key=u?P*u+n:0;if(seen.has(key)){T[i].push(seen.get(key));continue;}seen.set(key,S.length);T[i].push(S.length);S.push([n,u,d+1]);H[d+1]=(H[d+1]??0)+1;}
 }
 let D=S.map(([_,m])=>+!!m), n=new Set(D).size;
 for(;;){let Q=new Map;const U=T.map((r,i)=>{let z=[D[i],...r.map(j=>D[j])].join();if(!Q.has(z))Q.set(z,Q.size);return Q.get(z)});if(Q.size===n)return [S.length,n,H.length-1];D=U;n=Q.size;}
}
const caps=[1,2,3,4,5,6,7,8,9,10,11,12];
if(JSON.stringify(caps.map(c=>census(15,c,0)))!==JSON.stringify([[3,3,2],[11,7,5],[89,23,9],[118,27,8],[162,32,6],[187,39,5],[199,41,5],[199,41,5],[210,44,4],[213,45,4],[213,45,4],[216,46,4]]))throw Error('census');
for(const [m,c] of [[0,12],[1,27],[2,24]]){
 if(census(15,c-1,m)[0]===216 || String(census(15,c,m))!=="216,46,4")throw Error('generators');
}

```
