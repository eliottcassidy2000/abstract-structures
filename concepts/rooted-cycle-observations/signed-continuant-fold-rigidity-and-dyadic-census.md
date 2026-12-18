# Signed continuant monomials force reflection at every scale

The [dyadic signed continuant obstruction](https://github.com/eliottcassidy2000/math/blob/4fabf284934e14daeea84c4ecf2c3bf21200dbb4/research/fermat-dark-pole-dyadic-signed-continuant-jet-obstruction.md) exhibits deep jets by folding a word around a free center with negative reversed signs on the right. At length n=2^k−1 those folds are not just sufficient: **every monomial word is a full iterated fold**. The census at every binary precision is exact as well.

For a sign word w let K_w(z) be the path determinant with diagonal signs times z and off-diagonals −1. Define H_w to be K_w multiplied by its leading sign, so H_w is monic.

**Theorem.** H_w ≡ z^n modulo 2^a precisely when the first j=min(a−1,k) successive folds are present. A fold means w=(u,ε,−reverse(u)), with ε free, and the next fold is on u. A length-one word can always be folded once, to empty. The number of passing sign words is
```
2^(j + 2^(k−j) − 1).
```
In particular there are exactly 2^k real monomial words. At n=15 the counts at moduli 2,4,8,16 are 32,768, 256, 32 and 16; all higher moduli stay at 16.

## Mod 4 forces the outer fold

Write F_l for the all-positive continuant. Changing signs relative to a reference word v amounts to changing diagonal entries by −2v_i z, so modulo 4 the difference is the sum of those single changes. Modulo 2 the cofactor after deleting site i is always F_(i−1)F_(n−i), regardless of signs. Choose a fully folded reference word, whose below-leading coefficients are already zero. The condition of vanishing below the leading coefficient modulo 4 is
```
Σ_changed i F_(i−1) F_(n−i) = 0 mod z^(n−1) over F₂.
```
Multiplying either polynomial by its leading sign makes no difference to this condition.

Let n=2m+1. The cofactors at reflected positions coincide. The first m+1 cofactors, including the center, are a basis of the even polynomials of degree at most 2m: the ordinary product identity
```
F_a F_b = F_(a+b) + F_(a+b−2) + … + F_(|a−b|)
```
follows from the continuant recurrence by induction, and these sums form a triangular basis. At dyadic n the central cofactor is F_m²=z^(2m) modulo 2, by the binary continuant fold. Therefore modulo z^(2m) the first m cofactors remain independent, and the central cofactor vanishes. The changed sites must occur in mirrored pairs, with the center unconstrained. Relative to the folded reference, that is exactly the outer negative reflection.

## Higher precision peels one fold per digit

For a folded word, the exact continuant identity gives H_w=z H_u². If E=H_u−z^m is nonzero and h is the minimum valuation of its coefficients, then h≥1 by the binary fold. Write E=2^h E₀ primitive. The defect H_u²−z^(2m)=E(2z^m+E) has coefficient valuation exactly h+1: at h≥2 the second factor divided by 2 reduces to z^m; at h=1 it reduces to z^m+E₀, nonzero because deg E₀<m. In either case multiplication of the primitive reductions in F₂[z] cannot introduce extra cancellation. A zero defect stays zero. Thus each extra binary digit forces another actual fold. Each forced center supplies one independent sign; the residual word has length 2^(k−j)−1 and is free. Over the integers arbitrary precision forces the entire chain, proving rigidity.

## Side result: arbitrary odd lengths at mod 4

For arbitrary odd n=2m+1, the same first m+1 cofactor polynomials form a basis before dropping the top coordinate. Projection to any set of below-leading odd output coefficients is surjective as a map of changes of individual signs modulo 4, after dividing the differences by 2. With d=2^v₂(n+1)−1, the coefficients below z^d are already even for every word. The (d−1)/2 odd powers below it impose independent affine binary equations for vanishing modulo 4, so exactly 2^(n−(d−1)/2) words pass that jet test. This last statistic is a mod-4 test, not a claim that every passing word attains real order d.

## Replay and archive bridges

Exhaustive check of all sign words through length 17, including every precision through 2^8:
```js
function check(n){
 const A=Array(8).fill(0),R=Array.from({length:8},()=>[]);
 let d=1;while((n+1)%(2*d)===0)d*=2;d--;
 for(let m=0;m<2**n;m++){
  let a=[],b=[1];
  for(let i=0;i<n;i++){
   const c=[0,...b.map(v=>(m>>i&1)?v:-v)];
   for(let j=0;j<a.length;j++)c[j]-=a[j];
   [a,b]=[b,c];
  }
  let h=0;
  for(let k=1;k<=8;k++)if(b.slice(0,n).every(v=>v%2**k===0))A[k-1]++;
  if(b.slice(0,d).every(v=>v%4===0))h++;
  R[0].push(h);
 }
 if(R[0].reduce((s,x)=>s+x,0)!==2**(n-Math.max(0,(d-1)/2)))throw [n,"max order mod4"];
 if(n===d){
  const k=Math.log2(n+1);
  for(let a=1;a<=8;a++){const j=Math.min(a-1,k);if(A[a-1]!==2**(j+2**(k-j)-1))throw [n,a,A];}
 }
 return A;
}
for(let n=1;n<=17;n++)check(n);
```

- [Chan–Pak's ternary endpoint reflection](https://github.com/eliottcassidy2000/math/blob/24acc0614578bcc6497a6f2f74e85e4a6c6ad6ba/05-knowledge/results/chanpak_ternary_emptying_20261115/ENDPOINT_REFLECTION.md) separates endpoints by an exact polynomial identity, rather than identifying them from a residue count. Here mod 4 detects which reflected sign pairs are compulsory.
- [Pascal fault pooling and charged cuts](https://github.com/eliottcassidy2000/math/blob/21d91f4670c394d0852410aec1f3df399d82ff3e/research/gilbreath-overlap-error-correcting-coefficient-cuts.md) keep coefficient-level constraints. Here the single-flip cofactor basis makes the entire first lifted coefficient bank explicit.
- [Minimal Petersen repairs](https://github.com/eliottcassidy2000/math/blob/b649aaa66099779a7954438293d84d63f384e8ab/research/hardy-petersen-minimal-planar-deletion-sets-and-reliability.md) classify every extremizer instead of assuming one construction exhausts the sample. The continuant result gives the analogous exhaustiveness for the dyadic jet family, not a Petersen or shtuka theorem.
