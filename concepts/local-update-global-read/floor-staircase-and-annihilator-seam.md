# The cube staircase and the annihilator seam

**Exact for every integer modulus m >= 2.** This extends the three prime identities by explicit boundary corrections and gives a geometric read of the archived divisor balance. It is not a Fermat-prime, Pollock, or tournament conjecture proof.

## One reflection and one double count

Let K=(m-1)(m-2). Write A, B and C for the user's cube-floor, multiplication-floor and inverse-cube sums with p replaced by m. Let Z count 1 <= i < m with m dividing i^3; let W count ordered (i,j), 1 <= i,j < m, with m dividing ij. Then

```
A = (m-2)(m-1)(m+1)/4 + Z/2
B = (m-2)(m-1)^2/4 + W/2
C = (3m-5)(m-2)(m-1)/4 + Z/2
A + C = (m-1)K + Z
2(A - B) = K + Z - W.
```

On the cube edge i -> m-i, and on a multiplication row j -> m-j, the two least residues sum to m unless both are zero, when they sum to zero. The unreduced total in each of the first two sums, after division by m, is m(m-1)^2/4. Subtract half the number of nonzero residues to obtain A and B. No permutation property of cubing is needed.

On the integer rectangle 1 <= i < m, 1 <= k <= K, A counts cells on or below the cube graph (mk <= i^3); C counts contacts on or above it (i^3 <= mk). The cutoff is floor((m-1)^3/m)=K. All cells are counted once except equality cells, which are counted twice, and there are exactly Z. Thus the cube and inverse formulas hold unchanged precisely for squarefree m, while the multiplication formula holds unchanged precisely for prime m.

## The zero seam is a divisor lattice even with names removed

Keep the binary relation E(i,j) = [m divides ij], allowing diagonal cells. If d=gcd(i,m), the row support consists of the nonzero multiples of m/d modulo m, and has size d-1. Identical rows correspond exactly to identical d. Moreover support inclusion is divisibility of d: the reverse implication follows by testing the least positive element of a nonempty support. The distinct row supports ordered by inclusion, with an extra top for the omitted zero row, are therefore the full divisor lattice. The prime types are its atoms; the squarefree types are the joins of atoms; discard the two endpoints for the archived F,U,S conventions. The zero seam is not just a correction count: its inclusion geometry realizes the [old divisor split](https://github.com/eliottcassidy2000/math/blob/56f8a14a941a45e863d58b1a79ad7a06f50e39b9/05-knowledge/results/trijection_reset_20261020/arithmetic.md).

The cube diagonal selects row types by the independent test m | d^3. For m=p there are no positive cube contacts. For m=p^3 the marked types are p and p^2; a p-row does not meet another p-row in the product-zero relation, whereas all products involving a p^2-row inside this marked board vanish. For m=p^2qr with distinct primes the only marked type is pqr and the entire marked board has zero products. This labels the exact p^2/pqr exchange between two archived 3–4–3 partitions: pqr is marked and p^2 is not. Thus the tagged prime-to-nonsquarefree balance does not identify their placement on the cube seam. In particular for 60 the single nonzero contact is 30, not 4.

In general if m=∏ℓ^a, then Z+1=∏ℓ^(a−ceil(a/3)). For the product relation the number of zeros including the two axes is ∏ℓ^a[1+a(1−1/ℓ)]: each local valuation j<a contributes (ℓ−1)ℓ^(a−1) pairs and the zero row contributes ℓ^a. Subtract 2m−1 for W. The cube contact labels and the pair seam are different projections of the same valuation thresholds.

## Three archive transfers

- [Tournament staircase anti-palindrome](https://github.com/eliottcassidy2000/math/blob/51cba80533a4a510301075293eaadb7d3d40e89e/01-canon/theorems/THM-316-staircase-antipalindrome.md): reversing endpoints supplies a bijection of counts without claiming that rows are entrywise the same. The negative-residue reflection here pairs weights rather than paths, and preserves the exceptional zero cells.
- [Projective slope pencil](https://github.com/eliottcassidy2000/math/blob/0e0a6217d6c7a16b56cd5dccd19dd2de030669dd/01-canon/theorems/THM-3505-r5-projective-slope-pencil-and-anchored-haar-basis.md): a projected read can lose the zero columns or retain their positions. Here the floor sums retain only mass; keeping row supports upgrades the mass to an inclusion geometry.
- [Ramanujan half-density and marked derivative](https://github.com/eliottcassidy2000/math/blob/1ece157001637120f4260478719aef48c2e6d9e9/05-knowledge/results/core_descent_endpoints_20261112/CONNECTIONS.md): the functional substitution transports a scalar only with its derivative factor. Here transposing the staircase transports the count only with its exact-equality correction. The two transports are analogous, not the same identity.

Direct integer checks: all 159 moduli from 2 through 160, covering 1,352,560 multiplication cells; checked all three formulas, every row's zero count and the proper divisor type count. The proofs above are independent of this range.
