# The Zsigmondy six: prime support, lift depth, product clock, outer clock

There are four different things to compare in the [actual two/six wheel fibre](gilbreath-wheel-zero-fibre-six-point-duality.md). They agree on the order six only where that order is explicitly retained.

## The arithmetic exception is exactly a repeated local mark

The [original Zsigmondy theorem](https://zenodo.org/records/2131326) has the well-known base-2 exception at exponent six: 2^6−1=63=3²·7, with ord_3(2)=2 and ord_7(2)=3. No prime gives order six, but ord_9(2)=6. The cyclotomic read Phi_6(2)=3 is not empty. It records the single extra 3-adic digit over the older exponent-two site. The 7 gives neither a new prime nor more depth at six, since it already divides 2^3−1 exactly once.

In the prime block from 18,540,463 the inherited holes at offsets 22,24 have exact valuations v_5=1 and v_7=1 respectively. Among the four new holes, offsets 12 and 10 have v_5=2 and v_7=2 respectively. The other new offsets 4 and 6 are divisible by neither. This is the literal comparison to the cyclotomic reread: the tracked names 5 and 7 are not primitive on extension, but their maximum depths each rise by one, and the surviving Gilbreath three still pays zero. This is for the marked wheel colors, not the full divisor sets: if all prime factors of every hole are named, each of the four new holes also has at least one new prime name. The displayed direction is therefore a statement about the actual projection, not a Zsigmondy theorem for prime gaps.

## Product clock and prime-power clock really are the same six-cycle

Let U=(Z/9Z)^*. There is an explicit group isomorphism

    x ↦ (x mod 3, 2^((x²−1)/3 mod 3) mod 7)
    U → (Z/3Z)^* × <2 mod 7>.

The second coordinate is well-defined because x²≡1 mod 3, and using x+9 instead of x has the same quotient mod 3. It is additive in the exponent because (1+3a)(1+3b)≡1+3(a+b) mod 9. On multiplying x by 2, the first coordinate swaps and the exponent increments by one. Thus the single order-six clock at 9 is literally conjugate to the joint 2-by-3 clock at 21. In the latter, a primitive order-six prime is absent even though the joint period is six.

## The six-point outer action keeps the order but changes the orbit ledger

Multiplication by 2 on U is a 6-cycle. Transport it through [Cameron's six-pentad action](https://webspace.maths.qmul.ac.uk/p.j.cameron/MTH714U/gn5.pdf#page=8). Its cube on U is a triple transposition, which becomes a single transposition on pentads. Since conjugation through the outer action preserves order, the image of the original 6-cycle must have cycle type **3+2+1**: among order-six types that is the one whose cube is a single transposition. An independent enumeration of all 15 synthemes and six pentads gives permutation (1 3 2)(4 5)(6) for lexicographic pentad labels using residue order (1,2,4,5,7,8). This is not the product clock's action: 2×3 produces one orbit, whereas 3+2+1 is a disjoint orbit decomposition of an alternative six-point action. The six physical wheel holes need not admit that permutation as an arithmetic symmetry.

## The elementary continuation past six

For k≥1 the cyclotomic factor at 2·3^k is, with x=2^(3^(k−1)), x²−x+1. Its 3-adic valuation is exactly one: x≡−1 mod 3 gives x²−x+1≡3 mod 9. Every other prime divisor p has exact order 2·3^k for base 2. Indeed x³≡−1 mod p while x≠−1 mod p (otherwise p divides 3); and p is odd. This fixes the two-part of the order at 2 and forces the full 3^k. For k=1 the entire factor is 3; for k≥2 it exceeds 3 and primitive prime support is restored. Meanwhile ord_(3^(k+1))(2)=2·3^k by lifting v_3(4^(3^k)−1)=k+1, so the primary clock was never missing.

For the Fermat side, each prime divisor of 2^(2^n)+1 has exact doubling order 2^(n+1), hence is already primitive at the corresponding dyadic step. This contrasts directly with exponent six; it does not give a second prime divisor, and therefore does not prove another Fermat number composite.

Three archival connections: [aliquot and named return clocks](https://github.com/eliottcassidy2000/math/blob/0de16150/05-knowledge/results/aliquot_20_metagraph_10_radix9_64_first_return_20261209.md) separates multiple return times on the same physical cycle; [incoming-tree depth](../abstract-concepts/incoming-tree-rigidity-wieferich-boundary.md) keeps the lift digit invisible at the first modulus; [signed Pell caps](../abstract-concepts/pell-valuation-signed-graph-compatibility.md) distinguishes new prime names from changing the exact valuations of earlier marks. No equivalence of open conjectures or group towers is asserted.
