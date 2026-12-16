# Translate a named Collatz return by moving its affine residue mark

The [shared cycle-label chart](https://github.com/eliottcassidy2000/math/blob/0e772d8a8d8a2a0a695d5786ad57a5d2e1c0a9/research/collatz-cycle-chart-five-deep-three-exact-tariffs.md) labels the plus heights 1→4→2→1 with sizes 3→15→7→3. The [signed arc chart](https://github.com/eliottcassidy2000/math/blob/ecd56f132d64be2cb4fa31f2d3e80c7b97225217/research/ramanujan_signed_collatz_table_common_quotients.md) uses 5→17→9→5. These charts describe the same odd-to-odd maps, but a zero residue in one is not a zero residue in the other.

Keep the dynamical sign σ fixed. Write the table address as M=4n+c with chart sign c. A return to residue a modulo an odd N corresponds to the height residue u=(a−c)/4 in Z/N. For one hop of halving depth j the exact condition is
```
(2^j−3)u = σ (mod N).
```
In particular a nonunit u cannot be the common height residue of such a return. If u is a unit the clock target is 2^j=3+σ/u. This invariant height residue is what travels: replacing c by c′ replaces a by a+c′−c at **each** endpoint or intermediate checkpoint. Consequently the finite directed graphs of named residue constraints are isomorphic, with each edge still carrying the very same j. This preserves all ordered-route halving prices and CRT compatibility, including mod-5 bridge marks when their residues are transported too. It does not identify the actual multiplication tables or reinterpret the transported marks as physical common-divisor labels.

For the plus rail, the natural c=1 zero mark has u=−1/4 and target 2^j=−1. In the c=−1 chart it is residue −2, not zero; its ordinary depths mod 27 and 81 stay 9 and 27. The c=−1 **zero** mark instead has u=1/4 and target 2^j=7; in the natural chart it appears as residue +2. It has least depth 16 at both mod 27 and mod 81. Nothing changed the cost of a named itinerary: the two zero tests name different residue classes.

A depth lift can be read a trit at a time. On a unit target T modulo 3^h, the solutions form one class modulo P_h=2·3^(h−1), since 2 generates the units. Choose its least positive representative j_h. At level h+1 use j_h+bP_h, b∈{0,1,2}. Indeed 2^P_h≡1+3^h modulo 3^(h+1), so b is the unique trit of (T*2^(-j_h)−1)/3^h at the new level. This explains a shelf in the least depth as b=0, rather than a reset of either chart or any loss in the route translation. For T=7 it gives least depths 2, 4, 16, 16, 70, 394 for h=1,…,6; for T=−1 they are 3^(h−1).

Compare the [named wedge/frieze return gcd](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/wedge-frieze-cycle-return-gcd-certification.md): use a named reference before taking a gcd or a zero test. This note makes the reference move explicit and separates affine congruence from actual table divisibility. Exact finite power check through h=9.
