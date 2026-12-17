# Two arbitrarily high walls on the same consecutive-prime block

**Unconditional interior result; not the prime-2 assertion.** Fix a requested depth (d ≥ 1), and a positive modulus (Q). There is a fixed word (b=(b_0,…,b_{m-1})) of positive *half-gaps* with (m ≥ d) such that the actual consecutive-prime half-gap sequence contains blocks
```text
(L, b_0, …, b_{m−1}, R)
```
with (min(L,R)) arbitrarily large. One may arrange that the entire resulting absolute-difference triangle has a fixed reduction modulo (Q), simultaneously with this unboundedness. At every depth (j ≤ m) in its half-gap triangle, the two extreme cells are exactly (L-s_j), (R-t_j), where the corrections depend only on (b).

## Prime construction

Choose (k) large enough that the Maynard–Tao admissible linear-forms theorem gives at least (d+1) prime values among (k) forms. Fix (k) distinct offsets (0 ≤ h_i ≤ B), all multiples of the primorial through (k), with (B) independent of the guard length. For any integer (H ≥ 1), give every site of ([-2H,-1] ∪ [B+1,B+2H]) its own guard prime (q_j>B+2H+k+1), and impose (n ≡ -j mod q_j). The resulting progression (n=gn'+a) has (q_j divides g) for every guard. Each form (gn'+a+h_i) is primitive at these primes because (0<|h_i-j|<q_j). For primes not dividing (g) its simultaneous admissibility is exactly the admissibility of the original offsets under an invertible affine change. Apply the admissible linear-forms theorem as stated in the introduction of [Banks, Freiberg, Turnage-Butterbaugh, *Consecutive primes in tuples*](https://www.impan.pl/shop/publication/transaction/download/product/83188), based on [Maynard's sieve](https://annals.math.princeton.edu/2015/181-1/p07).

For sufficiently large (n) the guards are all strictly larger than their assigned divisors and therefore composite. **Take every prime in ([n,n+B])**, not just the selected prime forms. The actual first and last primes there then have preceding and following gaps exceeding (2H). There are only finitely many internal offset patterns in this fixed interval, so one occurs along (H → ∞); that pattern fixes (b). No prescribed subset of the forms is asserted to be prime. The modulus of the guarded progression depends on (H); this argument does not give a height-versus-rank rate.

## Exact fold

Write (D(x)_i=|x_{i+1}-x_i|), and (D^0b=b). For (0 ≤ j ≤ m) put
```text
s_j=Σ_{i<j}(D^i b)_0,qquad
t_j=Σ_{i<j}(D^i b)_{m-1-i}.
```
All entries of (D^i b) lie in ([0,max(b)]). By choosing both incoming half-gaps greater than (m·max(b)), each successive outer comparison subtracts the adjacent known interior term with no absolute-value reversal. Hence the two extreme cells are (L-s_j,R-t_j) as claimed; every intervening cell belongs to (D^j b). The final apex is (|L-R-s_m+t_m|). Take a further infinite subsequence with fixed (L,R mod Q) and fixed sign of (L-R-s_m+t_m); now every cell has a fixed residue. In the usual triangle on prime values this describes the entries from the first gap row, with all displayed entries multiplied by two.

This removes an entire route to proving the conjecture: fixed-depth contraction into a universally bounded band does **not** hold for unrooted blocks of actual consecutive primes, even under a fixed finite collection of modular observations. A proof at 2 must distinguish the rooted boundary from these translated local cones. The final apex may cancel; the theorem does not claim actual-prime synchronization of the two large gaps. The conceptual distinction parallels the [atlas's cap-two first-contact note](https://github.com/eliottcassidy2000/abstract-structures/blob/ac0a2cdfb616e31c7989ec2b631e2ab70a6e9c7f/abstract-concepts/gilbreath-marked-k4-contact-reset.md), but removes the cap and uses genuine consecutive primes. Unlike the [37-clock fixed XOR](https://github.com/eliottcassidy2000/math/blob/b12942a10e0551aef7c8f003a9cf80e4f54bf99b/research/gilbreath-period37-pentagon-fixed-xor-mask.md), the retained modulus here cannot recover the measured height.

## Three archive transfers

- [Aliquot exponent boxes](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/check_lattices.py): their proper-divisor support deletes the top tuple, a choice lost in the individual exponent intervals. Here the first deleted datum in a local prime description is the pair of exterior gaps, which controls both wall heights.
- [Petersen product vertex figures](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/04-computation/experiments/petersen_product_4polytope_20261001.py): locally admissible faces still need a separate global span constraint. The prime construction avoids the analogous logical mistake by retaining *all* primes inside the interval; endpoint compositeness alone never marks them.
- [Lonely Runner seventh-rounding](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/01-canon/theorems/THM-4449-lrc14-dyadic-seventh-rounding-energy-and-residual-haar-entry.md): keep folded phase and physical size as different observables. The explicit wall formula here exhibits arbitrarily large physical size in one fixed folded residue class.
