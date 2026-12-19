# Collatz cannot be encoded by automorphism towers of polynomial group order

Use the ordinary Collatz step T(n)=n/2 for even n and 3n+1 for odd n. Suppose a family of finite groups G_n is required to satisfy Aut(G_n)≅G_(T(n)) for all sufficiently large n. Then **|G_n| cannot be a nonconstant positive polynomial in n**, even with rational coefficients. In particular the obstruction is not confined to taking tournament size or |G_n| literally equal to n. A nonconstant rational function that is integer-valued for all sufficiently large n is a polynomial: subtract the rational polynomial quotient at infinity, whose possible fractional parts have a fixed denominator, and the remaining rational function tends to zero. Thus the obstruction also covers rational-function order. A constant order cannot give an injective encoding, since at each fixed finite order there are only finitely many group tables up to isomorphism.

This is a restriction on direct realizations of the numerical dynamics, not a proof that other reductions are impossible. Contracting the standard 1–4–2 loop or changing finitely many small states does not evade it. There is no proof here of either conjecture.

## Local group-order obstruction

For any finite group G and prime p,

    p divides |G| and p does not divide |Aut(G)|
    ⇒ v_p(|G|)=1 and p−1 divides |Aut(G)|.

Indeed Inn(G)≅G/Z(G), so the full Sylow p-subgroup P lies in the center. A central Sylow subgroup splits off: choose representatives for the cosets of P and write a product by g as a permuted representative times a member of P. Multiplying those P-members defines a homomorphism G→P (centrality makes their order immaterial), which sends a∈P to a^[G:P]. This restriction is invertible and gives a retraction, so G≅P×H. If |P|≥p², then Aut(P) has an element of order p: a power automorphism x↦x^(1+p^(e−1)) when its exponent is p^e with e≥2, or a transvection if P is elementary abelian of rank ≥2. Extending it by the identity contradicts p∤|Aut(G)|. Hence P≅C_p and its p−1 automorphisms extend.

This lemma is about orders; it does not assume the tower is centerless or identify abstract repetition with equality of the natural map.

## CRT obstruction for an affine branch

Suppose one branch is indexed by x, with source order A(x) and target order B(x), both positive for large x and rational polynomials. Clear denominators by one constant D. If A has a nonconstant irreducible factor f over Q that does not divide B, this branch cannot occur for every sufficiently large integer x.

Take an integer multiple of f to make it integral. Infinitely many primes divide its integer values. An elementary proof: if the only such primes were a finite set S, choose a with f(a)≠0. The nonconstant integer polynomial f(a+f(a)·(∏S)·t)/f(a) is 1 modulo all primes in S, but for sufficiently large t its absolute value is greater than one. Excluding the finitely many primes dividing D or the nonzero resultant of f and DB, choose p with a root r of f modulo p but with DB(r)≠0. Now use CRT:

    x ≡ r (mod p),       x ≡ 1 (mod p−1).

Choose x arbitrarily large in the class. Then p divides A(x) but not B(x); the local group lemma forces p−1 to divide B(x) and hence DB(x). However DB(x)≡DB(1) mod p−1. In the two branches below B(1) is a positive group order, so arbitrarily large p make this impossible.

## Apply it to Collatz

On the even branch n=2x the order pair is P(2x), P(x). If these two polynomials have no separating irreducible factor, every root r of P satisfies that r/2 is also a root. Since the set of roots is finite, every root is 0. Hence P=c n^d with d≥1. For such P the odd branch n=2x+1 has order pair P(2x+1), P(6x+4), whose roots −1/2 and −2/3 are distinct, so the branch obstruction applies. If the even branch does have a separating factor, it already gives the contradiction.

The shared clock analogy from earlier sessions therefore needs more than a size map. The [marked carry model](https://github.com/eliottcassidy2000/abstract-structures/blob/64262896120b58a33c14c2494f1e6123a4c9113f/abstract-concepts/one-tag-permutation-tower-leaf-budget-holes.md) is a finite centerless class and cannot loop nontrivially on its own. The linked [Hajiaghayi–Yun paper](https://arxiv.org/html/2612.22610v1) concerns Group Steiner Tree; its exchange argument allows recursive calls to be shared after controlled changes in coverage. That is a useful seam analogy, but not a way to identify two full forward orbits. In [Hamkins's canonical tower](https://arxiv.org/abs/math/9808014), the maps at finite stages are conjugation maps, and limit stages use direct limits, so transfinite termination alone also does not answer the abstract finite-loop question.

### One additional necessary condition for a finite abstract cycle

If Hom(G,Z(G)) is trivial, then Aut(G) is centerless. For z central modulo Z(G), the commutator with z is a homomorphism from G to Z(G), so z∈Z(G) and G/Z(G) is centerless. The kernel of Aut(G)→Aut(G/Z(G)) is trivial for the same reason: a central automorphism has α(g)g^(−1) defining a homomorphism to Z(G). Its image contains Inn(G/Z(G)), whose centralizer in Aut(G/Z(G)) is trivial for a centerless quotient (commuting with every inner automorphism forces every element fixed). Hence all subsequent tower stages are centerless. In any nontrivial finite abstract cycle, every stage therefore has a nonzero Hom to its center and in particular its abelianization and center share a prime divisor. This eliminates a class of candidate groups; it is not a no-cycle proof.
