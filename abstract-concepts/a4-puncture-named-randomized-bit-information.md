# A₄ puncture decoder: exact price of a named bit, and randomized gauge-invariant limit

[Hardy’s puncture analysis](https://github.com/eliottcassidy2000/math/blob/7e3ebede9f130e9e7f51ad150a696e2fc1f343b2/research/hardy-a4-puncture-binary-decoder-sampling-price.md) compares conjugacy-invariant one-bit tests under independent *conditional* draws. It uses the puncture laws
```
O_g = D + 9^(−g) Δ,       N_h = U + 3^(−h) Δ,
Δ = δ_identity − D,
```
where D is uniform on V₄ and U uniform on A₄. The full named-return local information for t=3^(−h) at t=0 is 9. The deterministic class-invariant separator retains 9/35 of it.

## Named deterministic bits: exact optimum 9/20

If the return is available in a fixed named frame, a deterministic subset may distinguish individual elements in a conjugacy class. Complement the bit if necessary so identity is accepted. Let j be the number of other V₄ elements accepted and k the number of accepted 3-cycles. Its two rates are
```
(1+j)/4 + (3−j)9^(−g)/4,
(1+j+k)/12 + (3−j)3^(−h)/4.
```
There is no separator for j=3. For j=0, k=0 collides at the torus and projective plane; k=8 collides at the sphere and projective plane. For k=1, the orientable rates are 1 (sphere), 1/3 (torus), and otherwise strictly between 1/4 and 1/3. The projective-plane rate is 5/12, and all other nonorientable rates are at most 1/4. Within each family the rates are strictly monotone, so this separates all surfaces.

At the nonorientable baseline the bit's information is ((3−j)/4)²/[p(1−p)] for p=(1+j+k)/12. For j=0 and 1≤k≤7 the maximum is unique in k at k=1 (denominator is smallest there), giving 81/20, or 9/20 of full. For j=1 the maximum even without requiring separation is 9/5, and for j=2 it is 9/11, by checking the two endpoints of the feasible p interval. Thus modulo complement the optimal deterministic named bit accepts identity and one particular 3-cycle. The class sizes make the 4096 subsets reducible to 36 (j,k) types after complement; the arithmetic above checks them all. A named bit is not itself gauge-invariant on each return, even though its marginal rate under central laws does not depend on which particular 3-cycle is named.

## Randomized gauge-invariant bits have sharp unattained supremum 9/11

Always accept identity, reject the other V₄ elements, and accept elements of one conjugacy class of 3-cycles with probability 3/ℓ for a prime ℓ≥5; reject the other class. Then p_O is unchanged while p_N=1/12+1/ℓ+(3/4)3^(−h). Every p_O has reduced denominator involving only primes 2 and 3; every p_N has a noncanceling ℓ in its denominator. This separates all surfaces, and as ℓ increases its information tends to (3/4)²/[(1/12)(11/12)]=81/11, or 9/11 of full. There is no uniform finite-gap or sampling claim as ℓ grows.

For the upper bound, the binary information functional is u²/p+u²/(1−p), u=d p/dt, convex in (p,u) by quadratic-over-linear convexity, with the usual constant-channel limits. Every randomized channel is a mixture of deterministic ones. If separation is temporarily dropped, the same endpoint check gives a unique deterministic maximum up to complement: identity alone, at 81/11. Equality in the convex bound requires that every supported deterministic channel maximize; mixing the identity test and its complement strictly loses information unless only one is used (the scores of their positive outputs are different). Identity alone and its complement fail separation (h=2g), proving nonattainment. For exact sufficiency instead of one bit, the three-state read {identity, V₄ minus identity, outside V₄} retains all the information for both families: conditional on a state, the named return is uniform in that state. Three states are necessary since the three score values 9, −3 and 0 at the nonorientable baseline are distinct.

## Three archive lenses

- [Ternary Collatz query budgets](https://github.com/eliottcassidy2000/math/blob/c61ce8f43118aea1f09e3c901246f4a327f628ad/research/collatz-ternary-checkpoint-precision-fault-tradeoff.md): exact identifiability and the price of repeated readout are different quantities. Here the one-bit channel's asymptotic information is optimized separately from its ability to separate all exact rates.
- [Heptagon basepoint versus sheet](https://github.com/eliottcassidy2000/math/blob/c61ce8f43118aea1f09e3c901246f4a327f628ad/07-reflections/the-heptagon-node-is-a-basepoint-not-the-sheet-state-codex-S6.md): choosing a representative does not give a gauge-invariant state. Here the name of one 3-cycle boosts a deterministic read, while randomized class membership recovers precision without retaining that name.
- [Carousel unbased ordered square](https://github.com/eliottcassidy2000/math/blob/c61ce8f43118aea1f09e3c901246f4a327f628ad/research/carousel-ordered-square-conjugacy-recovers-cyclic-order.md): inner conjugacy preserves an entire cyclic order but not the first marked element. The puncture law shows the cost of an individual member versus its conjugacy class even when the conditional law itself is central.

This is a finite-palette observation problem, separate from drawing actual prime-adjacent labels or proving Gilbreath. It does not include the cost of producing a conditional draw.
