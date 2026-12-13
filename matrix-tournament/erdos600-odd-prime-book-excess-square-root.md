# Bounded book excess forces square-root sparsity in the prime difference chart

This extends [Hardy's exact small-excess result](https://github.com/eliottcassidy2000/math/blob/972b92a79c3bf312393a3b26427654f0705773d6/research/hardy_erdos600_odd_group_book_excess_rigidity_20261213.md) for a marked three-part tournament associated to [Erdős #600](https://www.erdosproblems.com/600). It concerns only that chart, not unrestricted #600.

Take an odd prime p and a symmetric mask S containing zero in Z/p, of size s<p/2. For x outside S, write r(x)=#{(u,v) in S²:u+v=x} and H=max r(x) outside S. The chart's largest book is p−2s+H.

**Upper bound.** The maximum possible s with H≤h satisfies
```
floor(s²/4) ≤ h(p−s).
```
In fact [Pollard's truncated representation theorem](https://doi.org/10.1112/jlms/s2-8.3.460) gives ∑_x min(t,r(x))≥ t(2s−t) for integer 1≤t≤s, since 2s<p. The part in S is at most ts; the part outside S is at most h(p−s). Hence t(s−t)≤h(p−s). For s≥2 take t=floor(s/2); s=1 is immediate. In particular, with H≤2, the mask size is at most √(8p+17)−4, since floor(s²/4)≥(s²−1)/4. Positive-density masks in this prime chart incur an excess linear in p, not O(1).

**Matching order for H=2 by an explicit symmetric Sidon construction.** For an odd prime l put L=2l² and let A consist of the l integers
```
a_i = L + 2li + (i² mod l),   0 ≤ i < l.
```
Every a_i belongs to [L,2L). If two unordered sums agree, the low remainders' sum lies in [0,2l), so the high parts give i+j=k+m. Reducing the low equality modulo l yields i²+j²=k²+m²; this implies equal products in F_l and therefore equal unordered pairs of indices. It also follows that every positive difference between distinct elements of A has a unique ordered representation: equality a_i−a_j=a_k−a_m gives a_i+a_m=a_k+a_j.

Embed S={0} ∪ A ∪ (−A) in Z/p for any prime p>8L. All sums in [−4L,4L] retain their integer distinctions mod p. Positive sums from two positive entries lie in [2L,4L), positive mixed differences lie in (0,L), and sums using 0 fall in S. Thus no outside value has more than two ordered representations. A sum of two distinct entries of A is outside and has two, so H=2. For every sufficiently large prime p one can take an odd prime l of order √p with 16l²<p (Bertrand's postulate suffices), so the largest mask size is Θ(√p). The leading constant is not settled.

**Why one cannot simply pass to composite groups.** Any proper subgroup is a zero-excess mask. There is nevertheless a useful reduction if an H≤2 mask S contains a nontrivial subgroup U of an odd abelian group. A nonzero U-coset with at least two points of S must be full: at any missing point it supplies at least four representations using one summand in U. The union P of the full U-cosets is a subgroup, because any sum of two full cosets supplies at least |U|≥3 witnesses at every point of their sum coset. Applying the same argument with P shows every other P-coset is empty or a singleton. For a missing point in a singleton P-coset the pair using P and the singleton already consumes both allowed ordered representations. Consequently if b,c,b+c are nonzero occupied cosets, their selected representatives must satisfy f(b)+f(c)=f(b+c), including b=c. In an empty P-coset, only coincidences of sums of selected representatives can violate the excess bound. These conditions are also sufficient. This is a quotient reduction, not a classification of subgroup-free masks.

Direct replay for the construction gave (p,s,H) = (149,7,2), (401,11,2), (787,15,2), (1949,23,2), (2707,27,2), (4637,35,2), (5779,39,2), (8467,47,2).
