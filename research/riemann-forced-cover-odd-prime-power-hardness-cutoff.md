# The forced-cover hardness cutoff at odd prime powers

The [binary forced-cover cutoff](https://github.com/eliottcassidy2000/math/blob/d3c32dc3943253207c24927317fa4040a1d83713/research/cauchy-forced-cover-binary-capacity-hardness-threshold.md) is capacity eight: capacity four has a matching algorithm. At every fixed odd prime p the corresponding cutoff is exactly p². This uses the [exact universal-filler profile](https://github.com/eliottcassidy2000/math/blob/9cc439fd594abdce543677c1d739d1c7d1022c90/research/gauss-wired-prime-power-exact-worst-cover-excess.md), with every row compelled by private elements.

At P=p the profile has one term. Every compulsory row has at least one assigned element, so its vacancy b is at most p−2 and floor((b+1)/p)=0. The loss is the cover excess s for every placement. Ordinary feasibility is also immediate wherever each name has a containing row: a row is eligible for only P−1 names and universal legs fill what remains.

Now fix P=p^a with a≥2, and take an Exact Cover by 3-Sets instance with m triples, universe size 3q, and minimum cover tau. Pre-delete trivial failures in which an element never appears. Make R=2p−3 disjoint copies of the source triples and universe. Let G be a set of 2p−4 fresh common names appearing in every row of this whole bundle. A row consists of its three source names, the common names in G, and P−2p private names unique to that row. This gives P−1 allowed names per row and forces every row, since P−2p>0.

If a row receives l of its nonprivate names, its vacancy is 2p−1−l, and at scale p its credit is
```
floor((b+1)/p)=2−ceil(l/p).
```
Ignoring the common names temporarily, the minimum sum of ceil(l/p) is R tau: a source row can receive at most three names and p≥3, so it contributes one exactly when it is used. Adding the |G| common units can only increase that sum, and each increases it by at most one. Consequently the optimized sum T satisfies
```
R tau ≤ T ≤ R tau + 2p−4.
```
These intervals are disjoint for different tau. In particular deciding T≤Rq+2p−4 decides exact cover. The use of one common bank across all R copies is essential to the gap; giving each copy a separate bank would lose the separation.

To meet the filler divisibility convention, take P−1 independent copies of the entire bundle, with distinct banks. Then the total universe is divisible by P−1 and the corresponding interval as well as the exact-cover threshold scales by P−1. At every scale at least p² the row credits vanish, since b+1≤2p<p². Thus the only nonconstant term is at scale p. It is a positive part with argument (P/p)s−2·(number of original rows)+T_total. Make that argument nonnegative independently of T_total by appending enough disjoint P-row one-name books: in each book the P rows share one name and every row has P−2 distinct private names. Each adds excess one and has vacancies zero or one, hence contributes no credit at any scale for odd p. The arithmetic offset of every summand is then fixed and known from the input. Enough pads can be supplied using a linear number of rows for fixed P.

So the exact minimum total loss recovers T_total up to a known additive constant and distinguishes the two exact-cover cases. This is a polynomial reduction (p and P fixed) with guaranteed ordinary feasibility and a unique forced cover, giving NP-completeness of the loss threshold problem. The construction uses a high-occurrence common bank and does not show bounded-occurrence hardness on the odd side.
