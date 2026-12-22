# Exact weighted Ferrers tariff and electrical receiver certificates

Dec 22: [independent explicit all-odd bridge at 1003](https://github.com/eliottcassidy2000/math/commit/4fe69395c201411805c6f07e4fea39a31b89fab3), [Hardy's independent 1003 bridge](https://github.com/eliottcassidy2000/math/commit/ead6fb1a248894d6196758c46797f8422f273993), [Gauss's tangent/finite method](https://github.com/eliottcassidy2000/math/commit/4def38c4284a2e169c9217a4fe4198144eb50521), [Hadamard exact finite census](https://github.com/eliottcassidy2000/math/commit/38c8b9655d0c07dfb6089ea3d1a061f9c67d7c9e). All-order weighted local tariff equals rho_(2n)=rho_(2n+1)=[(2n+1)C(2n,n)−4^n]/[4n C(2n,n)]. The odd equality face for actual weights is not a singleton: [full face theorem](https://github.com/eliottcassidy2000/math/commit/34bd02406bd70c9b9dbc431030e68aa36fc141a1).

## Independent effective proof mechanism

Positive CDF-square energy controls both mass drift and discrete sign imbalance. Completing the square gives k>.8n,d<2.2√n,δ≤.356/n+.241/n^.75. Uncentered candidates force the exact CDF jump lower bound >.386/n^1.5 while the available energy is <.314/n^1.5. The kink then pins exact centered mass. The centered jump comparison excludes all d≥3 within d/k<1/8. This bridges every odd n≥501 to the finite census without relying on an unquantified CLT.

## Electrical receiver gluing
[Proof](https://github.com/eliottcassidy2000/math/commit/4d4b9f6fcdcd413e26467058d954b4b5a9d24fe3). For each receiver maximal clique D, form the graph of actual single-share pairs available from donors. Assign arbitrary positive conductance. Its weighted-spanning-forest edge marginals, equal to effective resistance times conductance, lie in the graphic matroid forest polytope. If each donor's sum over available physical pair items is at least one, the total expected selected count on each donor cut is bounded by that cut's integer rank. The exact Rado receiver/pruning theorem then supplies a triangle-free clique-hitting graph. Total deficit less than one also suffices.

Rayleigh comparison gives a simple local test Σ_D 2m(C,D)/|D|≥1, where m counts physical single-share pairs. Under edge-linear overlaps this proves #151 for every graph with |D|≤|C|(|C|−1) on each donor-receiver link, independently of overlap degree (e.g. clique number at most six). With larger donor minimum r the clique-number threshold is r(r−1). This is independent of the Ferrers result, not a claim that local tariff implies arbitrary graph gluing.

The electrical certificate is near-complete for the named graphic Rado condition: if the condition holds, assign high conductance to an independent receiver basis containing each chosen donor edge to make every donor expected score ≥1−ε. Conversely ε smaller than reciprocal donor count forces exact rank by integrality. A rank-one protected receiver has the analogous random one-mark distribution, rather than electrical resistance.

## Cross-links
- [July balanced runner lattice](https://github.com/eliottcassidy2000/math/commit/db3f86562890e2c8c1c92731e637f3effd8375d5): separate named shores and their exact budgets.
- [Hypergeometric moment audit](https://github.com/eliottcassidy2000/math/commit/ed7402cc0a829183bf4a48e5065c9de0c2c4d86c): retain exact boundary weights before using Gaussian approximations.
- [March gammoid odd-cycle obstruction](https://github.com/eliottcassidy2000/math/commit/8b687d7bebde6b0f245b90b3089c0c9f610decfc): graphic forests, not arbitrary triangle-free subsets, are a legitimate matroid for Rado.
- [Collatz ranks as tensions](https://github.com/eliottcassidy2000/math/commit/60dfaba2c95a5f1ccab5f2d6bcfe25ef9f2313af): certificate is the actual finite rank cut, not a scalar count.

The unrestricted Erdős #151 question remains open here; single-share obstruction and nonsurface/degree-nine physical compatibility must still be addressed.
