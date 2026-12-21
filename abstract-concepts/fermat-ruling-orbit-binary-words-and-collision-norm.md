# Binary orbit words for a single ruling on a complete chain of torsion exponents

Use the [Smith inverse](https://github.com/eliottcassidy2000/math/blob/53373230c63275455d1230f56f69faef2d64a69d/research/riemann-fermat-ruling-extension-orbit-from-smith.md) and the [least collision multiplier](https://github.com/eliottcassidy2000/math/blob/daf75bf8d6c92aa503ab599d9fd00974d9c925ad/research/cauchy-hodge-fermat-ruling-when-abstract-multiples-collide.md). Let T have p-primary cyclic factors with every exponent 1,2,…,A (multiplicities do not matter), and no larger exponent. Put d=v_p(g)≥1, where g is the free divisibility of the ruling relation (g,t). Then Aut(T)-orbits of t modulo gT, equivalently the abstract groups from the single ruling with T,g fixed, correspond exactly to **binary words of length A with fewer than d zeroes before the last one**. The zero word is included. The least p-exponent of a multiplier that hides the ruling relative to a split ruling is exactly the word’s Hamming weight h. Consequently:
```
number of orbits having split-hiding exponent h =
    1                            if h=0;
    binom(min(A,h+d−1), h)        if 1≤h≤A.
```
In particular when d≥A there are 2^A orbits, with the full binomial histogram, even though the extension labels themselves have many more possibilities.

## The word and its inverse

A nonzero pivot on a cyclic factor of order p^a has valuation b<min(a,d); write h=a−b for its order exponent. A pivot (b,h) can clear any pivot with larger or equal valuation and smaller or equal order exponent, by adding a homomorphism between the corresponding cyclic summands. Multiplying each pivot by a cyclic unit normalizes it. The surviving antichain, uniquely read by the rise-to-flat corners of the truncated order profile, consists of pairs (b_i,h_i) with b_i and h_i both strictly increasing. It obeys b_i<d and b_i+h_i≤A. The complete chain of exponents makes every such antichain realizable: use the factor of exponent b_i+h_i.

Read b_i as the number of zeroes before the ith run of ones, and h_i as the cumulative number of ones at the end of that run. These data specify the binary word up to its final run, then append trailing zeroes until the length is A. Conversely every permitted word supplies exactly these antichain coordinates. With h ones, if b zeroes occur before the last one, the prefix ends in one and has binom(h+b−1,b) choices. Sum over 0≤b≤min(d−1,A−h) to obtain the displayed count.

## Multiplication and pairwise collisions

Multiplying by p^k shifts each surviving pivot from (b,h) to (b+k,h−k), omitting h≤k. The new free valuation is d+k, so no additional pivot is lost by reducing modulo the new free divisibility. The dominance order is unchanged among surviving pivots. In the word model, this is exactly deleting the first k ones (or all if there are fewer) and prepending one zero for each deleted one. Trailing zeroes are unchanged. In particular the split ruling is reached exactly when all ones are removed.

For arbitrary exponent stacks, without requiring the full chain, the first abstract collision of any two rulings is equally explicit: its p-exponent is the largest h among pivots in the symmetric difference of their two original antichains. Indeed applying the same shift to both pivot sets preserves equality of surviving pivots and removes exactly those of height at most k. This is the pivot form of the profile threshold, not a test that recovers pointwise labels on old cycles. The construction concerns the finite extension model realized by Fermat rulings, not the pinned eight-plane class.
