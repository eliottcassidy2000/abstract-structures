# Four-branch leakage cancellation rules out 44 and 45 all-affected mixed matchings

In a balanced half-fiber marking of a hypothetical degree-57 Moore graph, if every branch is affected, the mixed support has **at least 46 edges**. This extends the [44 floor from components on two and three vertices](https://github.com/eliottcassidy2000/abstract-structures/blob/ca51ab156e3989db12475dbac5062d6c80eb4b46/abstract-concepts/moore57-three-branch-conjugate-cancellation-floor-forty-four.md). The new step borrows the [octavic order analysis's distinction between rational and quadratic slots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/607aa446278865b5664fa937bc1dc3f1a545c020/sources/octavic-signed-companion-exact-quartic-index-20261216.md): a quadratic leakage eigenvalue needs its test over its own field, not just the rational eigenvalue test. This does not decide existence.

Use the real symmetric rational projector compression A, with trace 152/5 and unscaled Gram G=225(A−A²). The Gram is block diagonal over mixed support components. If a Gram eigenvalue γ has 1−4γ/225 nonsquare in Q(γ), the corresponding rational primary space contributes zero signed rounding error: over each embedding the two eigenvalues of A are conjugate over Q(γ) and have equal multiplicity, one rounding to zero and one to one. For γ=0 it contributes no leakage and no rounding; for other eigenvalues shared between blocks, remove the entire rational primary space only once.

## All four-vertex trees cancel

For the claw, the three transported leaf words agree up to sign at the center by the 55 clean routes for each pair of leaves. Its nonzero Gram eigenvalue is 3γ twice, for γ=1−a²/196 with |a|≤13. The discriminant numerator is 10437+3a² over denominator 105². It lies strictly between 102² and 105² and cannot be 103² or 104² by reduction modulo 3.

For the four-vertex path 1–2–3–4, orient its signs so the successive signed correlations are a/14,b/14,c/14 with a,b,c in 0,…,13. On shore {1,3}, the Gram multiplied by 196 has diagonal entries 196−a² and 392−b²−c². Between branches 1 and 3, all routes except the routes via 2 and 4 are clean: their 54 correlations contribute an even integer. The via-4 correlation is ±c/14 because the 1–4 seam is clean. The via-2 correlation is between −1 and 1, and |c|/14<1, so the two exceptional contributions must sum to zero. At slot 2 the two transported words therefore have mutual correlation ±c/14. Removing their marked components gives the off-diagonal ±14c−ab after scaling. The other shore is its reflected version. This calculation uses named routes before taking the quadratic spectrum.

For a two-by-two scaled Gram block with eigenvalue λ=196γ, test whether 11025−λ is a square in Q(λ). If λ is rational, it is an integer. If λ is quadratic, set T=Tr(11025−λ) and N=Norm(11025−λ). A square would require N to be a rational square and at least one of T±2√N to be a rational square: take the sum or difference of the conjugates of a proposed square root. In the present positive range and with λ irrational, these sums do not vanish. None of the blocks passes this test, as checked entirely by integer arithmetic:
```js
const sq = n => Number.isSafeInteger(n) && n >= 0 && Math.floor(Math.sqrt(n))**2 === n;
for (let a=0;a<=13;a++) for (let b=0;b<=13;b++) for (let c=0;c<=13;c++)
for (const sign of [-1,1]) {
  const d=196-a*a, e=392-b*b-c*c, f=sign*14*c-a*b;
  const D=(d-e)**2+4*f*f;
  if (sq(D)) {
    for (const L of [(d+e+Math.sqrt(D))/2,(d+e-Math.sqrt(D))/2])
      if (L>0 && sq(11025-L)) throw Error([a,b,c,sign,L]);
  } else {
    const N=(11025-d)*(11025-e)-f*f, T=22050-d-e;
    if (sq(N) && (sq(T+2*Math.sqrt(N)) || sq(T-2*Math.sqrt(N))))
      throw Error([a,b,c,sign,N]);
  }
}
```

## Spend only the surviving coordinates

Let M be 44 or 45 and X=2M−57 the total degree excess above one. Let s be the excess of a component attaining the support spectral radius λ_support. Then s≥max(1,ceil(M(45−M)/9)−1), and λ_support²≤s+1 by the two-step row-sum bound. s≥1 even at M=45 since the support has a nontrivial component and cannot consist exclusively of isolated pairs. The distinguished component has at most s+2 vertices. Aside from it, any component not among K₂, P₃, P₄, and K₁,₃ has excess x≥3 and has at most x+2≤5x/3 vertices. Thus at least q=max(0,ceil((165+2s−5X)/3)) vertices belong to the four cancelling types.

Let U be the sum of the entire rational primary spaces that cancel, including any zero eigenspace. It contains all coordinate lines of the q counted vertices, so U-perp is orthogonal to them. The Gram trace on U-perp is therefore **at most 2M−q**, simply by bounding the Gram diagonal elsewhere by the mixed degrees and subtracting at least one degree per removed vertex. No estimate on the *total* trace deficit is needed.

The remaining A-eigenvalues must carry the rounding defect 2/5. As in the earlier projector bound, this forces trace at least B=45(1+sqrt(1−4(s+1)/225)) on U-perp. But B+q>2M at every allowed s. Here is a short integer replay:
```js
for (const M of [44,45]) {
  const X=2*M-57; let margin=Infinity;
  for (let s=Math.max(1,Math.ceil(M*(45-M)/9)-1);s<=X;s++) {
    const q=Math.max(0,Math.ceil((165+2*s-5*X)/3));
    const R=2*M-45-q;
    if (R<0) throw Error('unexpected sign');
    margin=Math.min(margin,9*(225-4*(s+1))-R*R);
  }
  if(margin<=0)throw Error(M);
  // 476 at M=44; 17 at M=45.
}
```
The separate clean-branch floor is not changed by this argument.
