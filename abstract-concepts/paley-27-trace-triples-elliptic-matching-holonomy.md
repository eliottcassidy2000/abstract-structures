# Paley(27): a majority triangle forgets its signed three-sheet return

Start with the [trace-orbit Heisenberg calculation](https://github.com/eliottcassidy2000/math/blob/01ca4bbcdb58ace4b620427fbf009afbba6b2c27/research/lagrange-hodge-wild-d4-heisenberg-unit-fixed-point-characters.md). The marking here is finer: each trace orbit is split into three additive cosets of the prime field. The majority tournament between trace classes, the exact exceptional matchings, and the resulting return permutations carry different information.

Put K=F₂₇, write T and N for trace and norm to F₃, and orient x→y when N(y−x)=1. This is the Paley tournament because N(z)=z¹³. Each coset x+F₃ is a directed triangle. For two distinct cosets choose representatives x,y and write z=y−x and t=T(z). Their nine entries are governed by

    N(z+a)=t a²+(1+s₂(z))a+N(z),     a∈F₃,

where s₂ is the second elementary symmetric function of z,z³,z⁹ and a³=a. Since z∉F₃ no value is zero. For t=0 the polynomial must be constant (a nonconstant linear function has a zero), so the blocks are uniformly oriented. For t≠0 the quadratic has its unique exceptional value t at a=(1+s₂(z))/t. At both other arguments it equals −t: completing the square gives values B and B+t, with B nonzero and B+t nonzero, forcing B=t. Thus between distinct trace classes the minority orientation is a perfect matching, and the majority is its six-edge complement. For the smooth elliptic curve Y²=N(z+X) over F₃ (the cubic is irreducible since z∉F₃), its Frobenius trace is t when t≠0, and −3N(z) when t=0. The trace is only the signed character sum; it does not name the exceptional matching.

## Three-fold return

Choose one coset from each trace class and traverse them in trace order 0→1→2→0 using the exceptional matching. If z₀,z₁,z₂ are the three representative differences, each has trace 1 and they sum to zero. The return is translation by s₂(z₀)+s₂(z₁)+s₂(z₂). Indeed the three constant 1's in the vertex shifts sum to zero; a change in representative adds a telescoping difference. Newton's identity s₂(z)=T(z²)−T(z)² in characteristic three turns the return into

    −T((z₀−z₁)²).

A traceless w outside F₃ has s₂(w)=−1 by the constant-polynomial argument, hence T(w²)=−1; for w in F₃ the latter trace is zero. Therefore the return is 0 on nine triples (arithmetic progressions in K/F₃; the third coset is forced by the first two) and +1 on the other eighteen. In the first case the exceptional edges on these nine vertices form three directed triangles. In the second they form one directed nine-cycle. Backtracking cancellations or majority arcs alone cannot recover this signed return. These are finite tournament and elliptic-trace identities, not statements about geometric Hodge cycle classes or BSD rank.

Checked separately by computing N(x)=x¹³ for all three shifts in F₃[u]/(u³−u−1), on all 54 ordered coset pairs of unequal trace, then composing all 27 three-fold matchings. The return histogram was {0:9,1:18,2:0}.
