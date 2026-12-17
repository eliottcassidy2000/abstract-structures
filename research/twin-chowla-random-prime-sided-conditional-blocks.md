# Exact conditional blocks for random multiplicative signs at prime-sided starts

The [first fourth-order dependence census](https://github.com/eliottcassidy2000/math/blob/fe70acf2ef909d718a05a5efbab38b58a569e561/research/twin-chowla-random-squareclass-first-fourth-moment-dependence.md) shows that an arbitrary octave of random multiplicative twin signs is not a bank of independent bits. On the subset of **prime-sided** starts, there is a useful exact replacement: after conditioning on the small prime signs, the remaining outputs are independent blocks of size at most three. This gives exponential concentration instead of relying on independence of all individual reads.

Let X>7, and let A be any subset of odd starts n in (X,2X] with at least one of n,n+2 prime. It can be selected by any fixed named root bank, independently of the random signs. Let f be completely multiplicative with independent fair signs on the primes and Y_n=f(n)f(n+2). Condition on all signs at primes <=X. For real deterministic weights w_n, one has

    Pr(|Σ_(n∈A) w_n Y_n|≥t | small prime signs)
         ≤ 2 exp(− t²/(6 Σ_(n∈A) w_n²)).

This is a statement about a random multiplicative model on marked arithmetic sites, not a deterministic Chowla estimate or a twin-prime lower bound.

## Exact component law

An odd composite <=2X+2 has all prime factors <=X: any proper odd cofactor is at least three. Thus above the conditioning boundary the only possible live signs in Y_n are the signs of endpoints that themselves are prime. Link two large primes if their difference is two. This graph is a matching, because among three positions p,p+2,p+4 above three one is a multiple of three. A singleton prime p can appear in only the starts p−2 and p, yielding a block of at most two observations. They are the same fair bit multiplied by their respective fixed small-side signs. A twin prime component {p,p+2} can appear only in starts p−2,p,p+2. In that order its full block reads

    (c_- A, A B, c_+ B),

where A and B are independent fair signs and c_-,c_+ are fixed conditional signs from the exterior composite endpoints. The full three-bit output is uniform on the four words whose product is c_-c_+; any proper subcollection is independent. A named root restriction or an octave boundary simply punctures these blocks. Different components use disjoint large signs, so their conditional laws are independent. This argument also describes the blocks when only one of the adjacent starts has been selected.

Each weighted block has conditional mean zero and is contained in an interval of radius at most the sum of its absolute weights. The squared radii sum to at most three times the sum of the individual squared weights. The standard bounded-variable exponential-moment argument gives the displayed conditional inequality, which also holds without conditioning.

The geometric distinction is that the underlying large-prime incidence graph is a matching, but its **start observations** form three named ports at a twin edge. Collapsing the two large-prime columns to a single bit erases the forced product relation. The small-prime part fixes that product, rather than making the three reads independent. The deterministic Liouville assignment is one fixed sign vector and concentration gives it no guarantee. Also this theorem makes no claim about the composite/composite starts outside A, which occur in the actual complementary Chowla sums.
