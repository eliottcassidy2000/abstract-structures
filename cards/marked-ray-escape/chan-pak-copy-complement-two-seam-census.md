# Noncontiguous half-switches: exact cross-count search without searching pairs

Use [the contiguous switch obstruction and its noncontiguous width-ten witness](https://github.com/eliottcassidy2000/math/blob/a38d1ec6c60ee166916ed0f5c3a97518cf3ef0b7/research/chanpak_rule90_outer_contiguous_half_switch_exact_gap_20261214.md) and the [Rule 90 path-count layer](rule90-cyclic-integral-lifetime-and-cut-alias.md).

On a one-apex transitive spine, start with a strong copy mask ww, where w begins in 1 and ends in 0. A minimum-size switch from copy to complementary phase flips exactly one contact per opposite pair. Keeping the first and last contacts makes the output precisely x complement(x), where x begins and ends in 1. Every such x can be combined with every legal w by the unique flip vector, irrespective of the Hamming distance from w to x. Therefore an exact ±2 pair exists iff the two integer count sets meet after one is translated by ±2. This reduces a quadratic pair search to two independent scans without dropping any legality constraints.

The one-apex count can be read left-to-right as follows: keep the prefix integer R and its last bit p, both initially zero. At a new zero, add R+p to the count, starting the count at one. At either bit b update R↦2R+b, p↦b. This is the geometric inversion weight plus the adjacent correction in the cited count formula.

## Exhaustive half-width census

For 2≤m≤22, the only half-widths with an exact ±2 pair are **2, 3, 10, 12, 13, 19**. All searched sums and prefixes are exactly representable in JavaScript numbers at these widths (the total count is bounded by 1+2^(2m)+2m). At the searched dyadic half-widths 4,8,16, **no** minimum-size bundle works, contiguous or not. The m=2 case does work. This is not a claim about m=32 or all dyadic half-widths.

A new width-19 replay witness has w=1011010011010100100 and x=1010011000001110111. The counts are 165801109809 and 165801109811, respectively, with the same fixed strong endpoint contacts. Widths 12 and 13 each have witnesses; the program prints a sample. In the output, count counts distinct (x,direction) with at least one matching w, not all pairs with multiplicity.

```js
function scan(m){
const half=2**m, pow=[1,1];for(let d=2;d<2*m;d++)pow[d]=2**(d-1);
function H(u,v){let R=0,h=1,p=0;for(let i=0;i<2*m;i++){let b=i<m?(u>>(m-1-i))&1:(v>>(2*m-1-i))&1;if(!b)h+=R+p;R=2*R+b;p=b;}return h}
const hm=new Map;for(let w=half/2;w<half;w+=2){let h=H(w,w);if(!hm.has(h))hm.set(h,w);}
let count=0, pairs=[];for(let x=half/2+1;x<half;x+=2){let h=H(x,half-1-x);for(let d of [-2,2])if(hm.has(h+d)){count++;if(pairs.length<6)pairs.push([hm.get(h+d).toString(2),x.toString(2),h+d,h]);}}
return {m,distinct:hm.size,count,pairs}}
for (let m=2;m<=22;m++) console.log(scan(m));
```

This narrows one compiler toward Chan–Pak; it neither excludes exact ±2 moves on other tournament constructions nor supplies a new global gap.
