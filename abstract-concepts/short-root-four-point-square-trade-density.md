# Short named factors make four-point square trades denser

[Cauchy's four-cycle trade](https://github.com/eliottcassidy2000/math/blob/951c623ee58555373ae036a173a74b8d24c8ac64/research/chowla-octave-four-point-square-trades-every-root.md) produces order X/q⁴ explicit quartets in each fixed named root of n(n+2). Preserve that square identity but scale the two sides separately by the complementary factors from the [balanced-root atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/d8b4c9a6205147b32d07a945d1a483298a3fe554/research/twin-chowla-criterion-balanced-named-root-factors.md). The lower bound becomes
` ≫ X/[q(q₀+q₂)³] `
once X exceeds a sufficiently large absolute multiple of q(q₀+q₂)³. Here q₀=gcd(q,r), q₂=gcd(q,r+2) for an odd modulus and a named root r, so q=q₀q₂. For comparable factors this is ≫X/q^(5/2), improving the uniform q⁴ denominator on the range where the construction supplies quartets. This is a lower bound, not a full count or a Chowla estimate.

## Rectangle with two hand-picked moduli

Put u=2q₀, v=4q₂, s=u+v; u≠v. Choose odd D with 2s≤D≪s and
`gcd(D,s)=gcd(D+u,|u−v|)=1,  gcd(q,D(D+u)(D+v)(D+s))=1.`
Existence uniformly: at each odd prime dividing q we avoid at most two residues because at least one of u,v is divisible by that prime. At an odd prime dividing (u+v)(u−v) there is only one forbidden residue; these two odd prime sets are disjoint and neither overlaps the primes of q, since gcd(u,v)=2 and any prime in q divides exactly one of u,v. Count D in [2s,3s] by CRT inclusion–exclusion. With M the odd radical of q(u+v)|u−v|, the main term is at least s/(2·3^ω(M)) and the error at most 3^ω(M). For every fixed ε>0, 3^ω(M)≪_ε M^ε (absorb finitely many small primes), and M≤s⁴. This is positive for sufficiently large s, taking ε<1/8. For the bounded remaining s, CRT gives a choice and enlarging the absolute implied constant covers them.

Take left vertices a₀=0,a₁=−2v, right vertices b₀=2D,b₁=2(D+u), and edge half-lengths dᵢⱼ=D+iv+ju. Choose t odd with
`t≡D(r+2) mod q,    t≡aᵢ mod dᵢⱼ for each i,j.`
The two edges of a row have the same required residue. Edges in a column have gcd dividing v, so the difference 2v of the two left labels is harmless. The diagonal gcds are 1 by the two first constraints on D. Thus generalized CRT solves the system with period L≤2q∏dᵢⱼ≪q s⁴. The starts are nᵢⱼ=(t−aᵢ)/dᵢⱼ−2. They are odd; they lie in the desired named root because
`aᵢ+dᵢⱼ(r+2)=D(r+2)+iv r+ju(r+2)≡D(r+2) mod q.`
Both terms added on the right vanish modulo q by the assignment of u,v. Each vertex label appears twice in the product ∏[(t−aᵢ)(t−bⱼ)/dᵢⱼ²], so it is an integer square.

Every t in ((D+s)(X+2), D(2X+2)−2v] puts all four starts in the octave (X,2X]. This t interval has length at least s(X−4). For X≫s the slopes are distinct enough that the starts are distinct and their order is fixed; distinct t yield different largest starts. Divide the interval length by L to obtain the asserted bound. All quartets contribute +1 to the completely multiplicative random fourth moment. The elementary CRT and square identity were also replayed exactly for all 201 named roots with odd q≤139. The [Pell second-moment benchmark](https://github.com/eliottcassidy2000/abstract-structures/blob/91cd60e9e4880ab890e471ec6a12776ca5c38134/abstract-concepts/pell-squareclass-separation-and-random-named-root-chowla.md) remains intact; no deterministic two-point Liouville cancellation follows.
