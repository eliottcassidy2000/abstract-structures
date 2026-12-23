# Four reflected tetrahedra: every residue, despite global sparsity

This is independent Pollock/square-sum arithmetic. Write T(x)=(x³−x)/6. For center m and integer offsets a,b, the four-term expression
T(m+a)+T(m−a)+T(m+b)+T(m−b) equals G=4T(m)+m(a²+b²).

**The entire same-center rail is surjective modulo every positive integer Q.** In fact m can be a unit modulo Q, and all four positive tetrahedral indices can be distinct. This contrasts with the [zero-density and prime exclusions for actual equalities](https://github.com/eliottcassidy2000/math/commit/882931eb4ce62fed85bcce6d561e83f3e18e8e1f). A proof cannot exclude even one global target from this rail by using only a fixed congruence.

For each odd p^k dividing Q and target N, at least one of m=1 or m=2 makes (N−4T(m))/m a unit, because the center constants are 0 and 4, distinct mod every odd p. Any unit modulo p is a sum of two squares: two sets of size (p+1)/2, the squares and u minus the squares, intersect. At least one coordinate is nonzero, so the solution lifts to every p^k.

At 2^k choose m=1 or −1. Both center constants vanish. Every nonzero 2-adic integer is, up to sign, a sum of two squares: write it as 2^j u, choose the sign so u≡1 mod4, and note that u or u−4 is a square since one is 1 mod8. Multiplication by 2 preserves representation via (a,b)↦(a+b,a−b). Zero also presents no obstruction.

To join these choices by CRT, fix m modulo p^(k+v_p(6)) for each prime-power factor (so 4T(m) does not change at the requested precision), and fix a,b modulo p^k. Choose offset representatives positive and distinct, then take m in its CRT class larger than both by at least two. All indices are then positive and distinct.

**Finite center palettes.** If Q contains p² for each of r different primes p≡3 mod4, no palette of at most r fixed integer centers covers every target modulo Q. Assign a different such prime p to each center m. If m is a unit, choose N≡4T(m)+p mod p²; a sum of two squares cannot have exact odd-prime valuation one in this class, because anisotropy mod p forces p to divide both coordinates. If p divides m, instead choose N≠4T(m) mod p. CRT gives one target defeating the entire palette. Thus no fixed finite palette works for all moduli.

The bound r+1 is sharp for odd Q made up entirely of those r primes to exponents at least two, provided each p≥3r+4. On the units, m↦4T(m) mod p then has at least r+1 distinct values (at most three preimages per value). Use CRT to choose r+1 centers with distinct constants at every p. Each p can disqualify at most one center by making the residual nonunit. At least one center remains good everywhere, and then the same offset construction works.

Exact support replay: 5,026 target residues across 16 moduli, including 1024, 729 and 1331, matched complete coverage. This is local universality, not a positive representation theorem or a proof of either Pollock conjecture.
