# Cofactor-weighted core cutoffs for Erdős 935

Fix k≥3 and write F(n)=∏_{i<k}(n+i). Let B₂ denote the powerful part. Uniformly for Q≥1 the number of n in [X,2X] with F(n)/B₂(F(n))≤Q is
```
O_k( X^(2/5) Q^(4/(5k)) log(2Q) ).
```
In particular for Q=cX^δ the exponent is (2+4δ/k)/5. This extends the [decaying retained-fraction estimate](https://github.com/eliottcassidy2000/math/blob/fc7847303362e9d16a70fd3cdb4e94bd97719137/research/erdos-935-decaying-fraction-exception-count.md) by selecting the two smallest singleton cofactors anywhere in the block and charging the cubic-core threshold relative to each cofactor. For δ=0 the separate [sieved estimate](https://github.com/eliottcassidy2000/abstract-structures/blob/891c48c4cce003a76f669685ea6d07487528f158/abstract-concepts/erdos-935-pell-core-pair-logarithmic-sieve.md) gives the sharper logarithm.

Write n+i=q_i b_i³ a_i², where q_i collects valuation-one primes and b_i collects odd valuations ≥3. The [local conversion](https://github.com/eliottcassidy2000/abstract-structures/blob/8739ac2bec5d8bf483d56575e5a56920de5cdd6a/abstract-concepts/erdos-367-935-exact-local-powerful-block-conversion.md) gives ∏q_i≤C_k Q. Thus if i,j mark the two smallest q_i, their product is ≤R=(C_k Q)^(2/k), by averaging the two least logarithms. There are only binomial(k,2) choices of sites; the minimum pair need not be adjacent.

Let B>0 be a real cutoff. If b_s>B q_s on one of the two marked sites, count that site alone by its positive square variable. There are at most O(sqrt(X/q_s) b_s^(−3/2)) choices, using the upper endpoint. Summing b_s>B q_s costs O(sqrt(X/B)/q_s), valid also if B q_s<1. Summing q_s≤R gives O(sqrt(X/B) log(2R)).

Otherwise b_i≤B q_i and b_j≤B q_j. The number of marked coefficient choices at a fixed site pair is bounded by
```
B² ∑_{q_i q_j≤R} q_i q_j ≤ O(B² R² log(2R)).
```
This inequality remains valid for B<1: a floor may then be zero. Each choice costs O_k(1) starts in the dyadic interval. Indeed after ordering the offsets, with g=j−i≥1, the equation is D y²−A x²=g with A=q_i b_i³, D=q_j b_j³. Put u=√D y+√A x. If two distinct u values have ratio v>1, then v+1/v=2(D y_1 y_2−A x_1 x_2)/g≥2+2/g. Since all u range over a fixed bounded multiplicative interval, the number of starts is bounded in terms of g, uniformly in the coefficients.

Choose B=X^(1/5)R^(−4/5). Both bounds give O(X^(2/5)R^(2/5)log(2R)). This only counts starts; it does not exclude all of them.

For triples and any fixed 0<ε<1, starts in [X,2X] whose powerful weight in either question exceeds n^(2+ε) have Q≪X^(1−ε), hence are at most O_ε(X^(2/3−4ε/15)log(2X)). The same argument covers growing cofactors with fixed k. At negligible cofactor growth, independent estimates using three genuine terms can be stronger. The older [marked multi-scale framework](https://github.com/eliottcassidy2000/math/blob/90b87e55c59828a3cc8735fe110d2cca205377f2/01-canon/theorems/THM-694-multiscale-witness-composition.md) is useful here: spend the core cutoff at the chosen site's local cost, not the worst cost across the bank.
