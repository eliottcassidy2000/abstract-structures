# 16,384-row seam: signed caps plus the coupled transverse moment

**Bracket: 16,768,582–16,769,024.** This combines [Shannon's signed clique model and 8,192 nonminimum floor](https://github.com/eliottcassidy2000/math/blob/3302158a54a2620486183bda81fb96e3a3d85236/research/shannon_additive_seam_exact_8192_signed_polar_clique_counts_20261213.md) with [Fermat's rectangle cancellation](https://github.com/eliottcassidy2000/math/blob/27daec1316535c8882ed88331f9bede94e029e80/research/fermat_additive_seam_exact_4096_rectangle_cancellation_20261213.md) and [Lagrange's coupled transverse moment](https://github.com/eliottcassidy2000/math/commit/678bdc0a91904353a713e77ba0b452b87edd8f41). The upper endpoint is a construction, not claimed exact.

At q=16,384 an optimal affine half gives at least the three-bit construction M₀=16,769,024 by the rigid-half join. Otherwise every half has at least H=4,190,456 bad pairs. For M≤B=16,768,580 (or B=16,769,022), every direction has count at most h=B−4H and the signed direction recurrence leaves only [0,774] and [5754,h]. The high set is nonempty by the half-count lower bound on the maximum direction, and closed under distinct sums since 2·5754−h>774 and the inherited direction triangle inequality uses h as an upper bound for M−4H. Adjoin zero to obtain U. Writing u=|U| and b=u−1, the mass bounds 4H+5754≤h b+774(q−u), 5754b≤B leave u=1024,2048.

Let z be the mean high count, X=M−bz the transverse count, N=q(q/u−1), and p(t)=t(q−2t)(q−u)/(2q). Fermat's inequality is X−S_N(X)/b≥mean p, where S_N is the minimum sum of the binomial of the degrees taken two at a time, on N slots of sum 2X. The mean is at least the endpoint chord L(z). Since g(X)=X−S_N(X)/b is increasing up to B−5754b, g(B−bz)−L(z)≥0 is necessary. The slope of L is below −b at both sizes and both ceilings. As a function of Y=B−bz the latter expression has slope 1−2 floor(2Y/N)/b+L'/b<0, so its maximum is at z=h. At B=16,768,580 the fourfold margins scaled by b are −5,747,996 and −46,033,129,240. The even-parity rule therefore forces M≥16,768,582. At B=16,769,022 the 2,048-element subspace is ruled out but the 1,024-element one survives. Thus every improvement over the construction must have exactly 1,023 high directions, not counting zero.

## Integer replay
Use the unchanged `model(r)` from the signed-cap source above. The postprocessing is:
```js
const q=16384,H=4190456,l=5754,s=774,F=model(14).f;
for(const [B,want] of [[16768580,[-5747996,-46033129240]],
                       [16769022,[8197378017,-34881102686]]]){
 const h=B-4*H, sizes=[], margins=[];
 if(Math.ceil(2*H/(q/2-1))<=s || 2*l-h<=s)throw Error("bands");
 for(let m=s+1;m<l;m++)if(F(m)<=B)throw Error("signed gap "+m);
 for(let u=2;u<=q;u*=2){
  const b=u-1;
  if(h*b+s*(q-u)<4*H+l || l*b>B) continue;
  sizes.push(u);
  const N=q*(q/u-1), L=B-b*h, R=B-b*l;
  const p4=m=>2*m*(q-2*m)*(q-u)/q;
  const k=Math.floor(2*L/N), S=k*(2*L-N*(k+1)/2);
  if(2*Math.floor(2*R/N)>=b||p4(h)-p4(l)>=-4*b*(h-l))
   throw Error("slope");
  margins.push(4*b*L-4*S-b*p4(h));
 }
 if(sizes.join()!=="1024,2048"||margins.join()!==want.join())
  throw Error(JSON.stringify({B,sizes,margins}));
}
```
