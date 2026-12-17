# The actual-prime depth-127 plateau has a unique sparsest two-level ancestor

The [integer prime census](https://github.com/eliottcassidy2000/math/blob/2758ec8d8e9e03670d844b5ec20521a2bb364256/research/littlewood-gilbreath-odd-divisibility-runs-actual-primes-1e9.md) found one zero followed by sixteen 13s at depth 127. The [adjacent dyadic atlas](gilbreath-adjacent-dyadic-lags-erasure-cycle-basis.md) keeps same-strand phase information in an XOR observer. Here the new mark is the *integer height at entry* into that observer.

## A complete inverse over a two-level collar

If a row uses only A and A+h, h>0, mark the upper value by 1; the absolute-difference row is then h times XOR of adjacent bits. All subsequent rows remain binary after division by h. Let D denote XOR of adjacent bits and q a power of two. To recover all length L+q−1 binary words x with D^(q−1)x=y of length L, choose the first q bits with parity y[0] and extend via

```
x[i+q] = x[i] XOR y[i] XOR y[i+1], for 0 ≤ i < L−1.
```

Indeed D^q is the lag-q XOR, and D^(q−1) at index zero is parity of a full q-block. Those facts recover the whole output by its first bit and consecutive differences. Each residue strand has two complementary completions. If the seed-zero strand has weight w_j and length n_j, the seed-one strand has weight n_j−w_j. Thus the full weight spectrum is the parity-y[0] part of the product over strands of (z^w_j + u z^(n_j−w_j)), with u^2=1. This is a separable weight calculation plus one parity check, not an enumeration of every word of length L+q−1.

In particular for q≥2, m≥2 and length mq, a normalized output consisting of one zero and then only ones has a unique sparsest ancestor: put ones exactly at positions q,2q,…,(m−1)q, indexing from zero. The lag-q seam flips once on strand zero, all other strands are constant. If the first bit of strand zero is zero, parity permits all other seeds zero, giving m−1 ones. If it is one, another seed must be one, giving at least m+1 ones. No onset at the prime-2 wall follows.

## Three actual-prime controls

Trial division gives all consecutive primes between each pair of inclusive bounds. Fold their half-gaps, and find the first row, walking backwards from the displayed record, which enters the uninterrupted indicated two-level collar.

| Supporting primes | Collar starts | Target depth | Actual upper-level sites at entry | Binary candidates and minimum |
|:---|---:|---:|:---|:---|
|464298727–464301349|120, levels 1 and 14|127|8,16|128; unique minimum 2|
|593766763–593768237|36, levels 1 and 15|39|20,24|8; unique minimum 2|
|709205177–709208911|172, levels 1 and 7|173|1|2; unique minimum 1|

The entry rows are *not* multiples of 13, 7, or 3 respectively; they are congruent to 1. The nonzero plateau is therefore a two-level XOR pulse, not leakage from an all-zero row. In the 13 case the first upstream row is not two-level at all: it includes 0, 1, 14, 15 and 16. The contrast packet 944489303–944492251, yielding 25 zeros at 127, is already binary at depth 44 on its own supporting window. This records an entry-time distinction, not a search over all prime windows or a solution to Gilbreath.

Replay the table and its uniqueness:
```js
const cases=[
 [464298727,464301349,120,127,13,"8,16"],
 [593766763,593768237,36,39,14,"20,24"],
 [709205177,709208911,172,173,6,"1"]];
const prime=n=>{for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true};
const step=a=>a.slice(1).map((v,i)=>Math.abs(v-a[i]));
for(const [lo,hi,start,end,h,high] of cases){
 const P=[];for(let n=lo;n<=hi;n+=2)if(prime(n))P.push(n);
 let A=P.slice(1).map((p,i)=>(p-P[i])/2),prev;
 for(let j=0;j<start;j++){prev=A;A=step(A);}
 if(!A.every(x=>x===1||x===h+1)||prev.every(x=>[Math.min(...prev),Math.min(...prev)+h].includes(x)))throw Error("entry");
 const X=A.map(x=>(x-1)/h);
 if(X.flatMap((b,i)=>b?[i]:[]).join()!==high)throw Error("positions");
 let Y=X,q=end-start+1;for(let j=1;j<q;j++)Y=step(Y);
 let best=Infinity,k=0;
 for(let b=0;b<(1<<q);b++){
  const B=Array.from({length:q},(_,i)=>b>>i&1);
  if(B.reduce((a,v)=>a^v,0)!==Y[0])continue;
  for(let i=0;i<Y.length-1;i++)B.push(B[i]^Y[i]^Y[i+1]);
  let w=B.reduce((a,v)=>a+v,0);if(w<best){best=w;k=0;}if(w===best)k++;
 }
 if(k!==1||best!==X.reduce((a,v)=>a+v,0))throw Error("minimum");
}
```

Next test: look for the same sparse entry and the same single strand defect in independent actual-prime windows, including cases near the left edge. Neither the existence nor frequency of such prime windows follows from this inverse.

## Archive lenses
- [Kaprekar first jumps](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/05-knowledge/results/chanpak_kaprekar_decimal_20261123/FIRST-JUMP-SQUARES.md): separate the endpoint witness from the cost contributed by intermediate singletons. Here the seams specify where costs change; other strands pay only their independent constant-level choice.
- [Johnson root split and source/sink boundary](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/01-canon/theorems/THM-4177-root-split-johnson-current-and-source-sink-boundary-census.md): keep the attachment presentation rather than counting child orbits. Likewise each binary ancestor is a named strand assignment before any quotient by translation or complement.
- [Integer tetrahedral frieze Pell gap](https://github.com/eliottcassidy2000/math/blob/7407895d7f47dc0672da6cb15a5a06939833825a/research/integer-tetrahedral-frieze-sharp-pell-gap.md): a continuous lower bound can miss the attainable integral equality pattern. Here the parity mark changes a per-strand weight minimization into a rigid equality card; omitting it accepts spurious cheaper ancestors on some words.
