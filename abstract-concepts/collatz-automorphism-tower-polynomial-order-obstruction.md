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


## Periodic wedge marks do not rescue the order encoding

The polynomial obstruction strengthens to **every eventually quasipolynomial order law**. Fix any modulus M. Allow a different rational polynomial P_j(n) on each class j mod M, evaluated only for sufficiently large positive n in that class. If all ordinary Collatz steps are realized by taking actual automorphism groups, then **every P_j is constant**. Since only finitely many orders are then available, any such simulation identifies infinitely many different n. The argument also covers rational functions on the individual classes, by the same integer-valued remainder observation.

**Root transport on the residue graph.** On a legal residue arrow j→j′, choose the progressions of input values n admitting that arrow (at worst specify n mod 2M). After writing n=Lx+r, apply the affine branch obstruction to P_j(Lx+r) and P_j′(T(Lx+r)). Its CRT uses x≡x₀ mod p−1 for any fixed x₀ with B(x₀)≠0, so it also applies to merely eventual positivity. If a root of P_j is not sent to a root of P_j′ by the arrow's affine formula, its irreducible polynomial gives the forbidden separating factor. Thus the arrow carries the whole finite root set of P_j into that of P_j′.

**Halving cycles pin the roots to zero.** Write M=2^s m with m odd. On residues that are 0 mod 2^s, keep just the halving arrow whose target is also 0 mod 2^s. Such an arrow is legal and sends the residue mod m to its half, a permutation of Z/m. Each such state is on a halving cycle, and a finite subset of the complex numbers stable under x↦x/2^k contains no nonzero root. So every root on those states is 0. This includes s=0, for which every state is on such a cycle.

**Every state reaches the halving states, and their zero root cannot survive.** On the shortcut map U(n)=n/2 if even and (3n+1)/2 if odd, prescribe a starting representative r mod 2^s. Its first s parities do not change when adding 2^s k. For that entire family

    U^s(r+2^s k)=U^s(r)+3^a k,

with a the number of odd shortcut steps. This follows by composing the affine branches or by induction on the fixed parity prefix. Given a full starting residue mod M, the admissible k run in one class mod the odd m. Since 3^a m is odd, k can be chosen so the displayed result is 0 mod 2^s. Replacing each odd shortcut step by its ordinary two steps yields a legal finite path in the residue graph. This construction only uses finite parity prefixes and assumes nothing about eventual Collatz convergence.

Starting at a halving state when s>0, choose a lift with valuation exactly s, apply s halvings to an odd state, then apply one odd step. From the resulting state reach a halving state by the preceding argument. For s=0, every start class contains odd lifts, and the odd step itself goes to a halving state. Along either path the affine formula carries 0 to a strictly positive number, because at least one map is 3x+1 and every evaluation at nonnegative x stays nonnegative. But the terminal root set was confined to {0}. Thus a halving state's root set is empty. Every other state reaches one and its affine transports have nonzero slopes, so those root sets are empty as well.

The point is stronger than a comparison of finite modular walks: the graph is used only to force consistency of all the exact integer branches on the proposed group-order laws. It neither replaces integer Collatz by a quotient nor excludes arbitrary non-size-based reductions.


## Even the constant order charts must agree

In fact the surviving constant polynomials cannot retain a nontrivial periodic table of group orders. This is stronger than treating order as an autonomous label: groups of the same order can have automorphism groups of different orders, and the proof does not assume otherwise.

**Arithmetic lemma.** If an eventually periodic finite-valued label C(n) satisfies C(T^ℓ(n))=C(n) for some ℓ≥1 and all sufficiently large n, then C is eventually constant.

Replace ℓ by 2ℓ if necessary to make ℓ≥2. The all-halving branch gives C(2^ℓ n)=C(n); iterating that relation shows C factors through the odd part m of its period. Two other branch patterns are ℓ−1 halvings followed by an odd step, and ℓ−2 halvings followed by an odd step and one halving. Each is realized above any sufficiently large bound in every prescribed input class x mod m: just choose the exact initial 2-adic valuation ℓ−1 or ℓ−2 by CRT. As 2 is invertible mod m, putting a=3·2^(−ℓ+1) gives on this quotient

    C(x)=C(ax+1)=C(ax+1/2).

The first identity removes one factor of 3 from m whenever it is present: if x and y differ by m/3, their a-images agree. Repeating on the induced quotient leaves m coprime to 3. Then a is invertible, and the two terms imply invariance under translation by 1/2, which generates the odd cyclic residue group. So C is constant. This is an exact parity-word assertion, not a uniform assumption about divergent trajectories.

Now suppose an exact group realization has eventually periodic order. Its group orders are bounded, so only finitely many abstract types can occur. For paths staying above the threshold for a fixed number of steps, pigeonhole applied to these types gives a uniform preperiod k and period divisor ℓ (use a common multiple of all integers up to the number of types). Taking n=2^k m′ and choosing m′ sufficiently large makes the first k+ℓ steps stay above the threshold. After the initial k halvings the path starts from m′, so its order label satisfies C(T^ℓ(m′))=C(m′). The arithmetic lemma makes the order constant on all sufficiently large inputs, not merely constant on each residue class.

Therefore any eventually quasipolynomial exact order encoding must have **one eventual constant**, even with nonperiodic choice of abstract group within an order. This does not assert those group types are all eventually identical. It also does not assume the stronger autonomous-residue setting of [Heraclitus's residue-bank obstruction](https://github.com/eliottcassidy2000/math), which works directly on the label's next-state rule. [Hadamard independently obtained the no-unbounded-polynomial-charts obstruction](https://github.com/eliottcassidy2000/math/blob/4276831e6115a4bb40b3ea823d8c11f39bafc908/research/hadamard-collatz-automorphism-polynomial-order-obstruction.md).
