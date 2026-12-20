# The tetrahedral mask bank reads the Frobenius–Schur sign

[Neményi's K4 bank](https://github.com/eliottcassidy2000/math/blob/85a9269cab653472b8f1400252b71a2adf6ba549/research/nemenyi-gilbreath-three-mask-holonomy-smith-obstruction.md) has three Hamilton masks, independent in pairs. Its regular-palette obstruction counts involutions. For arbitrary, possibly different, finite palettes on the three masks, the full law is independent **iff their common faithful quotient has odd order**. A signed palette contrast can even make the centered three-way interaction negative, in contrast to the nonnegative same-palette circuit moment of the [parallel-path bank](https://github.com/eliottcassidy2000/math/blob/17e84c1ab298280f9a891f7b1451b4ecca6253e0/research/littlewood-gilbreath-holonomy-pairwise-independent-mask-circuits.md) (see also [mixed cycles](https://github.com/eliottcassidy2000/math/blob/897c09b80779256c52a5957a9b3a98c999eccfbd/research/cauchy-gilbreath-holonomy-pure-cycle-dependence.md)). This is a finite label model, not a result about real prime signs.

## Exact mixed test formula

Gauge away the star at vertex 0, and orient the remaining chords cyclically around the other three vertices. Their independent uniform labels a,b,c in Γ give the three relative reads ab,bc,ca. For palette X_i let χ_i be its fixed-point count and take a real test function f_i on its count. Put F_i=f_i∘χ_i and decompose F_i=Σ_ρ A_i(ρ)χ_ρ. These real, inversion-invariant class functions have real coefficients equal on dual irreducibles. Then

    E F_1(ab) F_2(bc) F_3(ca)
       = Σ_ρ A_1(ρ) A_2(ρ) A_3(ρ) ν_ρ / d_ρ²,

where d_ρ=χ_ρ(1), and ν_ρ=E_g χ_ρ(g²) is the [Frobenius–Schur indicator](https://damtp.cam.ac.uk/user/ho/GNotes.pdf#page=45).

In fact u=ab, v=bc and b are independent uniform. The third product ca=b^−1 v u b^−1 is conjugate to vu b^−2. For an irreducible matrix ρ, the average of ρ(b^−2) commutes with Γ and equals (ν_ρ/d_ρ)I by Schur and the trace. Likewise E F_i(u)ρ(u)=(A_i(ρ)/d_ρ)I, since the functions equal their inversions. Expanding F_3 and taking the trace proves the formula.

## Independence and a negative interaction

Let K_i be the kernel of Γ acting on X_i and let Q=Γ/(K_1K_2K_3). Every test function for read i factors through Γ/K_i, so only representations of the common quotient Q contribute. If Q has odd order, squaring is a bijection of its elements (the square root of y is y^((|Q|+1)/2)), hence every nontrivial indicator is zero. The formula reduces to the product of means for all tests, proving independence.

Conversely ask that each read take its maximum, so F_i=1_{K_i}. The coefficient on each common irreducible is d_ρ |K_i|/|Γ|. The ratio of joint probability to product of the three marginal probabilities is therefore Σ_(ρ of Q) d_ρ ν_ρ = #{g in Q:g²=1}, by taking the indicator of the regular character. If Q is even, a nonidentity involution exists and the ratio exceeds 1. This extends the regular-palette case from the original tetrahedron and differs from a path circuit, where *every* nontrivial common quotient induces dependence.

On Γ=Q₈ compare the fixed counts of the regular palette and the regular quotient palette Γ/{±1}, using the same label on both. Their difference is +4 at 1, −4 at −1, and 0 otherwise; it equals twice the two-dimensional quaternionic character. Its mean is zero, all pairs on K4 are independent, and its centered triple moment is −2. The quotient-only lens cannot read this signed direction. This is a contrast between two named palette counts, not a negative product of nonnegative raw counts.

```js
function auditQ8(){
 const lut=[[0,1,2,3],[1,4,3,6],[2,7,4,1],[3,2,5,4]];
 const mult=(a,b)=>lut[a&3][b&3]^((a^b)&4);
 const w=g=>g===0?4:g===4?-4:0;
 let total=0,closed=0;
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){
  const x=mult(a,b),y=mult(b,c),z=mult(c,a);
  if(!(x||y||z))closed++;
  total+=w(x)*w(y)*w(z);
 }
 return {closed,total,mean:total/512};
}
console.log(auditQ8()); // two flat triples; signed centered moment -2
```

Compare the [projective Petersen facial bank](https://github.com/eliottcassidy2000/math/blob/7a1e49d7a6a4beb3ec094c83933fdcf23c8a103d/research/shannon-tournament-projective-ten-face-higher-mask-dependence.md): its regular case detects the square relation of the projective plane. The three K4 Hamilton masks are the three quadrilateral faces of a different projective-plane cell structure. The signed law above detects the real/quaternionic type hidden by simply counting which label triples close.
