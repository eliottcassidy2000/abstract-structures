# The sixth final-band exception has a sharp five-sixteenths ceiling

In the punctured Boolean cube model from the [fourth and fifth exception proof](https://github.com/eliottcassidy2000/math/blob/70661390fe44bd03e5fadb4df0c349b4e2fce34f/research/gilbreath-final-band-fourth-fifth-outlier-sharp-increments.md), let P=2^d, d≥6, and C_t be the minimum raw edit cost with at most t named Pascal exceptions. Then

    max(C_5 − C_6) = 5P/16.

This is 320 at width 1024: the sharp fifth-exception bound stays flat at the sixth, rather than dropping again. The only six-exception targets attaining the radius from the five-exception code are parities of six distinct named bits. This classifies target codewords, not all original tapes.

## Proof

Write the target set as XORs of at most t squarefree monomials, constant allowed, and omit the lane at the all-zero address. For any tape, triangle inequality through a closest six-term word bounds the saving by the largest distance of a six-term word from the five-term target set. Using such a target as the tape proves equality.

A six-term word with a degree-two or higher monomial is within P/4 by deletion. Repeated terms cancel. If it uses the constant and five singletons, replace the constant plus any two singletons 1+x+y by xy. Their discrepancy is exactly the double-zero face, so on the punctured cube this costs P/4−1. The only remaining targets are six-bit parities; restrict every other bit. On each resulting six-cube a trial with at most five monomials still has at most five terms, since a restriction takes each monomial to zero or to a monomial, and repeats cancel. Independent exact minima are 20 on the full six-cube and 20 on the punctured one. A single bank [1,6,24,42,52] attains both and can repeat on every fiber. Thus the distance in the big cube is 20P/64.

## Exact kernel

A bank is a subset of the named monomials. Mask a is 1 at z precisely when (z & a)=a. This uses two 32-bit halves and checks every bank of size ≤5, no floats in masks or scores. Separate minima make the free lane check explicit.

```js
const pop=x=>{
 x-=(x>>>1)&0x55555555;
 x=(x&0x33333333)+((x>>>2)&0x33333333);
 return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24;
};
const L=[],H=[];
let X=0,Y=0;
for(let a=0;a<64;a++){
 let l=0,h=0;
 for(let z=0;z<64;z++)if((a&z)===a){
  if(z<32)l|=1<<z; else h|=1<<z;
 }
 L.push(l); H.push(h);
 if(pop(a)&1){if(a<32)X|=1<<a;else Y|=1<<a;}
}
let full=64,punctured=64,count=0;
function visit(i,left,x,y){
 const w=pop(x)+pop(y); count++;
 full=Math.min(full,w); punctured=Math.min(punctured,w-(x&1));
 if(left)for(;i<64;i++)visit(i+1,left-1,x^L[i],y^H[i]);
}
visit(0,5,X,Y);
let a=X,b=Y;
for(const u of [1,6,24,42,52]){a^=L[u];b^=H[u];}
if([full,punctured,count,pop(a)+pop(b),a&1].join()!=="20,20,8303633,20,0")
 throw Error("bad exact cube check");
```

## Archive lenses and scope

* [Honeycomb Smith aliases](https://github.com/eliottcassidy2000/math/blob/cb379639f0ff3d243a0f7ab08da0038551f1e92a/05-knowledge/results/heraclitus_honeycomb_necklace_all_period_smith_aliases_20261211.md): equal critical groups at every period can still miss branch lengths. Here equal counts of bits turned on per monomial likewise miss its marked overlaps. The witness masks 42 and 52 have equal cardinality but different intersections with mask 6.
* [Primitive-port Egyptian fractions](https://github.com/eliottcassidy2000/math/blob/cadd06015a0e8e7b8361be99064c67a0e9c7dbb5/research/erdos_straus_primitive_port_geometry_replay_20261213.cjs): factoring out the gcd retains a coprime marked pair before testing the original equality. The cube analogue is restriction followed by XOR cancellation, not counting restricted monomials with multiplicity.
* [Derangement-zeta replay](https://github.com/eliottcassidy2000/math/blob/f466a2ac043e6a7528dc5773567ead24ffe868c8/experiments/rootless-simple-pencil-derangement-zeta-exponents.js): falling-factorial terms isolate an exceptional fixed-point count; on this cube the same binomial identity writes XOR as a finite signed sum of intersection weights. It provides a route to a non-enumerative ceiling, but the six-cube proof above is computer-assisted.

The result depends only on paired-lane parity and the free zero address. It gives neither a prime census value, the mod-30 midpoint eligibility test, nor a proof of Gilbreath.
