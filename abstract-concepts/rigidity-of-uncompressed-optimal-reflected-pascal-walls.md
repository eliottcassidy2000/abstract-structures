# Optimal reflected Pascal walls cannot hide extra address bits

[Gauss's disjoint-union reduction](https://github.com/eliottcassidy2000/math/blob/0ee1973baf8d56c3099f7652f3f236d6030daf99/research/gauss-gilbreath-reflected-pascal-disjoint-union-generator-infinite-frontier.md) classifies minimum traces *after* compressing to one more variable than the degree, via [Ellis–Sudakov, Theorem 4](https://arxiv.org/abs/1010.4877). Here is a rigidity result that removes the compression qualifier. For sufficiently large n and all m≥n, every complement-invariant polynomial of degree n−1, zero at the origin, with exactly 2^floor(n/2)+2^ceil(n/2)−2 monomials depends on just n of the original m bits. On them it is the balanced-pattern-or-complement indicator, with no extra variables hidden in the lift.

The proof in fact applies at any n≥4 for which the same sharp minimum and balanced equality classification hold on n variables. It is about binary reflected strips, not actual prime-gap inputs.

## 1. All lifted top monomials choose one common outside variable

Let I be the support of a top monomial (size n−1). Identify all variables outside I with a single new variable w. The resulting compressed polynomial still has degree n−1 and vanishes at both endpoints. Since its minimal number of monomials equals the original count, **the identification is injective on original monomials**: no pair can map to the same monomial without reducing the count, and identification fixes the count only if every fibre is a singleton.

The compressed polynomial therefore omits precisely the nonempty subsets of either of two balanced parts A,B, where w∈B. Each top compressed term omitting i∈I lifts to `(I\{i})∪{u_i}` for an outside variable u_i; the degree bound makes it a singleton outside. The top term omitting w is I itself. Take i,k in opposite parts (both in I). The (n−2)-face `(I\{i,k})∪{u_i}` occurs in the top lift omitting i. Invariance under global complementation says every (n−2)-face belongs to an even number of top supports, by expanding the degree-(n−2) coefficients of f(z+1)+f(z).

Potential other supports containing this face add back i, k, or an outside variable. Adding an outside variable would compress to a term omitting the mixed pair {i,k}, which the balanced compressed polynomial forbids. Of the other two possibilities one is already the lift omitting i; the other exists only if u_i=u_k. Thus equality holds across all cross-part edges on I. Both parts meet I when n≥4, so a single outside variable u accounts for all top lifts.

## 2. The omission counts pin that variable at lower layers

For any address variable v define L(v) as the number of original monomials not containing v. Any minimal compression that preserves v gives exactly the same L(v), by injectivity. In a balanced compressed model that count is 2^(size of v's part−1). In particular, the first compression assigns the correct counts to every variable in I. Every compressed monomial not containing w lifts to one not containing u, so L(u) is at least 2^(|B|−1). It can only be one of the two allowed part counts: compress using a top support `(I\{i})∪{u}` instead, which preserves u.

If n is even, or w belongs to the larger part when n is odd, the previous lower bound is already maximal. For the remaining odd case let |B|=a and |A|=a+1. Suppose L(u) were the larger count. Choose i∈B\{w} (nonempty for n≥5). Compress with the top support omitting i and containing u; all a+1 addresses of A survive, as does u. That would give at least a+2 labeled addresses with the larger omission count, impossible in a balanced compressed pattern. Thus L(u)=2^(|B|−1) in every case. Equality means *all* lifts of compressed monomials containing w actually contain u.

Now write f=g(z_I)+u·q(z_I,z_extra). The part not containing u is independent of the other outside variables, because it lifts only from compressed terms not containing w. Evaluate complement invariance at u=0: it gives g(z_I)=g(z_I+1)+q(z_I+1,z_extra+1). This forces q to be independent of every extra bit. Consequently f is exactly its standard balanced compression on I∪{u}.

## Count and consequence

There are binom(m,n) possible active sets. On each, the number of optimal polynomials is binom(n, floor(n/2)) if n is odd and half that if n is even, since swapping the two equally sized parts gives the same polynomial. Their truth-table weight is 2^(m−n+1); the minimal trace alone therefore forces the minimal number of reflected mismatch pairs (2^(m−n)). No assumption of an affine defect was made. This does not prove stability for near-optimal reports or remove the sufficiently-large qualification in the underlying generator theorem.

The n≥4 restriction on this lifting argument is genuine. At n=3, (z₀+z₃)(z₁+z₂) has four monomials and degree two but uses four active bits. It is complement invariant and vanishes at the endpoints, tying the three-bit minimum. A literal reflected-truth-table census at m=5 found exactly 15 degree-three minimizers at six reports (all supported on four bits) and 10 degree-four minimizers at ten reports, consistent with the count. The census is only an illustration; the classification above is proved via the stated compressed premise.
