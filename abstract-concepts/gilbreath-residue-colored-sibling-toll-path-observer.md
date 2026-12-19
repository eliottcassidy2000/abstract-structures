# Gilbreath: sibling-toll bounds from residue-colored triangles

Set g_i=(p_{i+2}−p_{i+1})/2 for primes p_0=2,p_1=3,…, and h_t at the left of the t-th absolute-difference row of g. If L_t is the left boundary of the prime triangle, L_{t+1}=|L_t−2h_t|. The first failure after L_1=1 therefore requires h_t≥2. Its exact value is the **maximum over all backward paths from the apex of (source gap minus the sum of all sibling values)**. For any path this quantity is ≤h_t by |a−b|≥a−b telescoped down the path. At every step choose the larger parent and this becomes equality. In particular, for a cap H on the original half-gaps, a failed apex has an ancestral path with at most H−2 positive siblings; more sharply, their sum is ≤H−2. At t=2^k−1, if p_{1+2^k} and p_1 differ mod 4, Rule 90 parity gives h_t odd (the row mod 2 telescopes to those two endpoints); a first failure there requires h_t≥3 and lowers the budget to H−3. The remaining obligation is to exclude such paths in actual consecutive-prime data; neither the parity identity nor the cap model accomplishes that.

## Residue toll and exact replay

Suppose the color at each vertex is its value modulo M, with canonical representative c in [0,M−1]. Given exact source values (or valid upper bounds), put U_child=max(U_a−c_b,U_b−c_a) and round down to the child's reported congruence class. This is an upper bound: the actual difference is max(a−b,b−a), the sibling's canonical residue is a lower bound, and rounding cannot go below a legitimate value in the class. Taking M=2^j makes the observers nested. The M=2 colors come from Rule 90 in the staggered triangular coordinates. Higher colors are supplied in the replay by the original integer fold, *not* inferred from the binary automaton. In particular x−y or y−x give the same next mod-4 color if x−y is even; for an odd difference they differ by 2, so its orientation matters. This specifies the first missing bit in the requested coloring.

On 8,192 original half-gaps from 3 through 84,053, test the 8,191 later left-wall depths. The certified depths (U≤1) number 11, 3,188, 8,191 and 8,191 for moduli 2, 4, 8 and 16, respectively; largest remaining bounds are 33, 13, 1 and 1. Three bits per interior color therefore suffice *on this fixed measured input*, given the full source row. This is a validation of the observer, not an independent primality proof or an unconditional cap on prime inputs. Even one synthetic tail (H,0,0,…) has h_t=H for all t; for H odd its wall parity is all ones, but it cannot be rescued by binary colors. The next proof obligation is to obtain sufficient cumulative charges or lower bounds for siblings from prime-specific constraints, without computing the unknown magnitudes first.

```js
const K=8192,p=[];
for(let n=2;p.length<K+2;n++)
 if(p.every(q=>q*q>n||n%q))p.push(n);
const a=Int16Array.from(p.slice(2).map((x,i)=>(x-p[i+1])/2));
const mod=[2,4,8,16], upper=mod.map(()=>a.slice());
const counts=mod.map(()=>0), max=mod.map(()=>0);
for(let t=1;t<K;t++)for(let i=0;i<K-t;i++){
 const x=a[i],y=a[i+1],h=Math.abs(x-y);
 for(let j=0;j<mod.length;j++){
   const mask=mod[j]-1,U=upper[j];
   const v=Math.max(U[i]-(y&mask),U[i+1]-(x&mask));
   U[i]=v-((v-h)&mask);
   if(U[i]<h)throw Error("invalid upper bound");
   if(!i){counts[j]+=+(U[i]<=1);max[j]=Math.max(max[j],U[i]);}
 }
 a[i]=h;
}
if(p.at(-1)!==84053||counts.join()!=="11,3188,8191,8191"||
 max.join()!=="33,13,1,1")throw Error("unexpected totals");
console.log({counts,max});
```

## Three archive transfers

- [Two-cusp braid audit](https://github.com/eliottcassidy2000/math/blob/45006b6184a5f6354feadb98c27a573563b65b0c/05-knowledge/results/planar_jc48_sep08_infinity11_braid_audit.md): the actual discriminant was checked before the marked paths were transported. Here certify each sibling charge before weighting the path.
- [Tournament flip isoperimetric experiment](https://github.com/eliottcassidy2000/math/blob/45006b6184a5f6354feadb98c27a573563b65b0c/04-computation/perfectoid_isoperimetric_s92u.py): a scalar count of orange cells cannot detect a cheap connected path; the support and location of the charges are what matters.
- [Lonely-runner phase-height carrier](https://github.com/eliottcassidy2000/math/blob/45006b6184a5f6354feadb98c27a573563b65b0c/01-canon/theorems/THM-2047-phase-height-toric-arrangement-for-lrc.md): labelled superlevel sets carry the exact obstruction; here the corresponding threshold set is backward paths with source minus toll at least two. A proof needs that set empty at each first-hit apex.

The [Rule 126 fixed-offset saturation](https://github.com/eliottcassidy2000/math/blob/deaa55ca6945b724900f7ecedec4dbd24b113679/research/rule126-outlier-banks-all-spare-reads-saturate-at-one.md) and the [finite-depth two-binomial census](https://github.com/eliottcassidy2000/math/blob/cdc14a6c4a145956234409c0a948de28c3cc2ee8/research/euler-rule126-exact-local-saturation-and-bank-census.md) are comparisons: a witness family must survive or fail an explicit adversarial test, but their interpolation triples and the integer fold's charged paths solve different problems.
