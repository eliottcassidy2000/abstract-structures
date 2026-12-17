# Higher frieze chords beyond the linear range: exact deep-anchor fibers

The [trace-zero response theorem](https://github.com/eliottcassidy2000/math/blob/5b8edab41200c1929ee9859ac1a31c4e84946f10/research/frieze-nonunit-pivot-next-digits-trace-zero-ambiguity.md) works in a range where the quadratic carry vanishes. The nonlinear coefficient model has an exact classification at every read precision, with a different fiber size when the second anchor is nonunit.

Let d,s≥1 and R=Z/p^(d+s). Fix residue vectors w_i modulo p^d, and vary columns z_i in R² with z_i≡w_i mod p^d. There are m≥2 columns. Observe every det(z_i,z_j) mod p^(d+s), equivalently its next s digits once the low digits are known. For a physical pivot diag(p^b,p^c), d=e−b−c: the actual columns are (p^b z_{i,1},p^c z_{i,2}), and determinant observations are mod p^(e+s). If s exceeds the original coefficient-register width, this is a model of fresh lifts, not a claim that every distinct lifted choice was already a distinct original column.

## Exact count with one primitive marked column

Assume w_r is primitive. Given any attainable transcript, let
```
λ = min(s, min_(i≠r) v_p(det(z_r,z_i))).
```
Then its fiber has exactly p^(3s+λ(m−2)) choices. At λ=0 the fiber is a free orbit of the SL₂ congruence kernel mod p^d, rather than merely a trace-zero linear space. When λ>0, there are additional slips even after all chord reads. For example, at p=2, d=1, s=3 and m=3, two transcripts whose anchor depths are zero and two have respectively 512 and 2048 choices.

Proof: take any representative of the attained transcript. An SL₂ change of coordinates puts z_r=e₁. A candidate replacement for that column has p^(2s) possibilities (u,v)≡(1,0) mod p^d. Each is the image of e₁ by an SL₂ matrix congruent to the identity, for instance the matrix with second column (0,u⁻¹). Undo this change on every column and count candidates with z_r fixed. The spokes then fix every y_i exactly. The only possible differences are x'_i−x_i=p^d k_i, with k_i mod p^s. All the other conditions are y_i k_j−y_j k_i=0 mod p^s. If λ<s, choose a spoke t with v_p(y_t)=λ and divide these equations by p^λ. The normalized y_t is a unit mod p^(s−λ). Therefore k_t is arbitrary, and each other k_i independently has p^λ choices. The resulting congruences also imply every equation not involving t, after multiplying by p^λ. If λ=s the equations are automatic; there are p^(s(m−1)) fixed-anchor choices, the same formula. Multiplying by p^(2s) finishes the count. At λ=0 the same argument shows every two frames of the transcript are related by the unique congruence-kernel element taking the two independent columns to each other.

## Adaptive read bank

First read the m−1 spokes from r. If λ=s these already determine the rest of the chord transcript throughout the fixed residue class. Otherwise select a shallowest spoke t and read the m−2 remaining spokes from t. The same calculation on the difference between two candidate completions proves those 2m−3 reads determine all chords at any s, including when the quadratic term is visible. This is a transcript reconstruction theorem; it does not replace higher-precision reads incident to the original pivot, or solve unknown Mondrian seam geometry. The proof has a primitive r hypothesis and makes no assertion without it.

The [precision descent result](https://github.com/eliottcassidy2000/math/blob/ca2e6d56405a1745b1f08360ffedbc07f8a0d70f/research/frieze-nonunit-pivot-precision-image-exact-filtration.md) asks a distinct question: which *old* classes admit extension when all pivot readings are also prescribed. The present chart measures what can remain invisible even if only the internal chords are read further. Similarly a Gilbreath carry register that sees only a later chord-equivalent statistic loses the anchor valuation; no prime-run upper bound follows.

## Three archival transfers
- [Period-14 local germ obstruction](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2050-period14-top-germs-do-not-determine-global-loneliness.md): an exact coarse transcript can hide a first-exit coordinate. Here the chord transcript can hide individual lifts, and λ measures the slack.
- [First unordered ghost packet](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_ghost_first_packet_unordered_finite_field_exact_order_test_20261210.md): one critical valuation can replace a larger battery of probes. Here the shallowest spoke determines the sufficient second read bank.
- [Alternation sign versus magnitude](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/amm12592_alternation_index_vs_thm3010.py): zero/nonzero type is coarser than magnitude. In the chord register every positive anchor depth is rank one modulo p, but different depths give different exact fiber sizes.

Exact replay, including d<s:
```js
for(const [p,d,s] of [[2,1,2],[2,1,3],[3,1,1]]) {
 const t=p**d,q=p**s,M=t*q;
 const det=(u,v)=>((u[0]*v[1]-u[1]*v[0])%M+M)%M;
 for(let l=0;l<=s;l++){
  const W=[[1,0],[1,p**l],[p,p**l]],base=[det(W[0],W[1]),det(W[0],W[2]),det(W[1],W[2])];
  let good=0;
  for(let k=0;k<q**6;k++){
   let j=k;
   const X=W.map(([a,b])=>{const c=j%q;j=Math.floor(j/q);const h=j%q;j=Math.floor(j/q);return [a+t*c,b+t*h]});
   if(det(X[0],X[1])===base[0]&&det(X[0],X[2])===base[1]&&det(X[1],X[2])===base[2])good++;
  }
  if(good!==p**(3*s+l))throw Error([p,d,s,l,good]);
 }
}
```
