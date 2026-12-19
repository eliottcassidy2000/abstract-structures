# Bias destroys finite mixing in the Rule 30 inverse collar

The [uniform inverse-stack theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/9e1b6fe77d3747c1eff09630f267d2a176b54d54/abstract-concepts/rule30-two-reverse-tail-law.md) has mixing time exactly 2r for r layers. Already for a single layer, replacing fair output bits by independent Bernoulli(p) bits destroys exact finite mixing whenever 0<p<1 and p≠1/2.

Use the incoming pair states 00,01,10,11 in right-to-left scan order. The zero and one maps are [0,2,3,3] and [2,0,1,1]. States 10 and 11 have identical successors, so lump them into C. With A=00, B=01 and q=1−p, the three-state matrix is
```
    q  0  p
    p  0  q
    0  p  q
```
The stationary eigenvalue is 1. The remaining eigenvalues have polynomial λ²−(1−2p)λ+p(2p−1); its discriminant is 1−4p². The full four-state matrix adds a zero eigenvalue, and the three-state projection is exact, not an approximation. For p<1/2 the slow nonstationary eigenvalue is real positive, with value (1−2p+√(1−4p²))/2. For p>1/2 there is a complex conjugate pair of modulus √(p(2p−1)); the nonstationary response rotates in its two-dimensional real invariant plane. For p=1/2 both are zero and two observations erase the dependence in law. The nonzero eigenvalues for other biases rule out exact mixing at any finite time (projection alone retains a nonstationary component).

This distinguishes an independent fair synthetic collar from a biased one. No assertion is made that the stationary Rule 30 center or the physical rim satisfies either random input model.
