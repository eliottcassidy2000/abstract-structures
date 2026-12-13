# Chronology conflict orientations and their gapless fibers

The [weighted conflict-graph proof](https://github.com/eliottcassidy2000/math/blob/1c93e01e45020ee804c42615621d13eb097f1947/research/gauss_gilbreath_chronology_conflict_graph_20261213.md) combines [Shannon's exact two-fold commutator](https://github.com/eliottcassidy2000/math/commit/e320b79e4bb49b6ab97c0fbc85934ae5eb0229e7), [Hadamard's marked budget](https://github.com/eliottcassidy2000/math/commit/eb9d074e462f4b659af8f0f2f19698df0628f854), and the [sharp forward/backward shelf gluing](gilbreath-forward-shelf-sharp-backward-fragmentation.md). Euler independently obtained the [global unrestricted-alphabet threshold](https://github.com/eliottcassidy2000/abstract-structures/commit/89d49063450e9390b2554b0b3217f70da8924ed4). Here the selective operation is to fix only the relative order of pairs with min(a,b,|a−b|)≥2, not all hot orders. Each acyclic orientation of that conflict graph is a fiber. Every weighted upper-budget ball around a schedule in its fiber still has gapless height image. In fact the same sorting path simultaneously works for any finite set of additive nonnegative pair-cost upper budgets with this common center, consistent with [Erdős's common-center result](https://github.com/eliottcassidy2000/math/commit/d2e4d50130d46027c916e3210711385167caaf97).

## Exact census in the consecutive-amplitude family

For n distinct consecutive amplitudes starting at ≥2, the conflict graph is the complement of the n-vertex path. Thus the number of marked chronology fibers is
```
C_n = sum_{0≤j≤floor(n/2)} (−1)^j binom(n−j,j)(n−j)!,
C_n / n! → e^(−1).
```
Indeed, each color class is a singleton or adjacent pair on the amplitude path; the paired classes form a matching. There are binom(n−j,j) j-edge matchings in the path, and each such partition gets (q)_(n−j) proper color assignments, where the subscript denotes a falling factorial. Apply [Stanley's acyclic-orientation theorem](https://www-math.mit.edu/~rstan/pubs/pubfiles/18.pdf) at q=−1. After division by n!, the absolute value of term j is bounded by 1/j! and tends to 1/j! for fixed j; dominated convergence gives the limit. These count classes, not distinct endpoint values and not prime tapes.

```js
function* words(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(const w of words(a.filter((_,j)=>j!==i)))yield [a[i],...w]}
const F=n=>n<2?1n:BigInt(n)*F(n-1);
const C=(n,k)=>F(n)/F(k)/F(n-k);
let out=[];
for(let n=1;n<=8;n++){
 const a=Array.from({length:n},(_,i)=>i), seen=new Set;
 for(const w of words(a)){const p=a.map(i=>w.indexOf(i));let s="";for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)s+=Number(p[i]<p[j]);seen.add(s);}
 let f=0n;for(let j=0;j*2<=n;j++)f+=(j%2?-1n:1n)*C(n-j,j)*F(n-j);
 if(f!==BigInt(seen.size))throw Error(n);out.push(seen.size);
}
console.log(out);
```
