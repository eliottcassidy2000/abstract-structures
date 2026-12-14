# Sharp dyadic flat endpoint checksums for the prime wall at every binary precision

**Exact identity, not a height proof.** Extend [Fermat's mod-8 checksum](https://github.com/eliottcassidy2000/math/blob/d08db93be2a6a7d1174165e9118ccf9c3e071b28/research/fermat_gilbreath_dyadic_wall_mod8_endpoint_checksum_20261214.md). For modulus 2^b and B=2^s, the flat sum F_n=(Σ_(j=1)^n D^j q)_0, D=S−1, needs exactly **2^(b−1)−1** variable odd labels at n=B−1 and **3·2^(b−2)−1** at n=B. Here q₀=3 is fixed; b≥2, s≥b and B/2^(b−2)≥b suffice. Sharpness is in the uniform arbitrary increasing odd-label model; for actual consecutive primes these are sufficient endpoint counts, not a claim against prime-specific simplifications.

## Stencil
Replace q by q−1, an even vector; differences kill constants. Only coefficient precision 2^(b−1) matters. In the Laurent polynomial ring take C=D/(D−1)=1+Σ_(a≥1)2^(a−1) S^(−a), finite at any fixed precision. Then F_B uses C(D^B−1), and F_(B−1) uses (C−1)(D^B−1)−1. The term −1 uses only q₀. For j>0 the coefficient of S^j in D^B has valuation t=s−v₂(j), because binom(B,j)=(B/j)binom(B−1,j−1) and the latter binomial is odd. Thus only j with t≤b−2 survive. Each such j contributes shifted indices j−a for a=1,…,b−1−t at B−1, and additionally j at B. The size condition makes the blocks disjoint and positive. There is one j at level zero and 2^(t−1) at level t≥1, giving the two counts. Each counted index changes the output when just that odd label changes by 2 in a sufficiently widely spaced list.

## Seven endpoint reads modulo 16
For m=B/2,v=B/4,
`F_(B−1)≡−q₀+q_(B−1)+2q_(B−2)+4q_(B−3)+6q_(m−1)+12q_(m−2)+12(q_(v−1)+q_(3v−1)) (mod16).`
At B add q₀+q_B+6q_m+12(q_v+q_(3v)). Indeed D^B≡(1−S^(B/8))^8 mod16 by three squarings from mod 2; the four terms with coefficient 8 cancel on the odd labels. Independently verified all 20 dyadic sample depths for B=16 through 8192 using actual prime labels, and 30 general support counts. At depths 4095 and 4096 the flat values are 8 and 4 mod 16, respectively.

## Signed remainder still required
Use the even interior a_t, wall w_t, cumulative sign G_t and signed integer z_t(j)=1{(D a_t)_j<0}·(D a_t)_j/2. Then exactly a_(t+1)=D a_t−4z_t. Define
`Y_n=Σ_(t<n,G_t=−1)(D^(t+1)q)_0/2`, `X_n=Σ_(t<n)G_t Σ_(r<t)(D^(t−1−r)z_r)_0`.
Telescoping gives `w_n=G_n[1−F_n+4(Y_n+X_n)]` as an integer identity. At mod 16, Y and X are needed mod 4. X uses the second bit of z and the signs G_t as weights, not the unweighted bulk XOR. Direct prime arithmetic independently verified the identity through depth 128. For example (F,Y,X,G,w)=(12,1,2,+1,1) at 64 and (6,0,1,−1,1) at 128, with F mod16 and Y,X mod4. It still cannot separate 1 from 17.

## Three older archive routes
- [Marked wild Frobenius binomial algebras](https://github.com/eliottcassidy2000/math/blob/27e804cb4607cfc4b27db9c6062f216f0abeea8a/05-knowledge/results/gauss_marked_frobenius_torus_endpoint_power_ranks_20261212.md): the two spectra identify the marked coefficient tower, not its trace transport. Here the endpoint stencil determines the flat sum, not the signed comparisons.
- [Tournament transfer identity](https://github.com/eliottcassidy2000/math/blob/f278136069cb2bae4cbd3dcc820c2359a84a9f48/03-artifacts/drafts/transfer-matrix-section.tex): an alternating endpoint sum recovers a designated functional without preserving the entire path table.
- [Quadratic direction rules for Erdős #86](https://github.com/eliottcassidy2000/math/blob/af62a98f518df494878a75d9ce9a26796914716c/05-knowledge/results/erdos86_quadratic_direction_rules_half_density_20261210.md): keep the scope of a restricted observer separate from a result on the unrestricted problem.
