# Exact local lift test for two square contacts, including singular roots and 2

**Atlas inputs.** The [singular residue seam card](https://github.com/eliottcassidy2000/abstract-structures/commit/ff2be7a7f5049b4c24998ebe6dd91d3cdbab1e29) gives the odd-prime unit test and a cyclic counterexample to edgewise congruences. The [two-contact compiler](https://github.com/eliottcassidy2000/abstract-structures/commit/88f0564746c068be5802d40a5d783f6079d2372a) supplies real-rank placement and Schur/CRT nonedge exclusion. Their composition gives a necessary and sufficient *seeded local step* even when neither marked root is a unit. This is not a claim that separately passing edge or first-lift tests suffices when all old labels are still free.

Suppose old labels a,b are distinct and p-integral, and prescribe x≡x₀, u≡u₀, v≡v₀ mod p^k with x+a=u² and x+b=v². Require the two edge congruences mod p^k initially. Set D=a−b and write ν_r(z)=min(v_p(z),r) (including ν_r(0)=r). Define a product-window test
```
P(r,t₀,s₀):   D ≡ t₀ s₀   mod p^(r + min(ν_r(t₀),ν_r(s₀))).
```
- If p is odd, the test is **P(k,u₀−v₀,u₀+v₀)**.
- If p=2, the test is the **OR of two** product-window tests:
  `P(k+1,u₀−v₀+e·2^k,u₀+v₀+e·2^k)` for e=0 and 1.

For one product window t≡t₀, s≡s₀ mod p^r, existence of ts=D is equivalent to P. Necessity is expansion of the product. To suffice, if a residue is nonzero choose the factor of smaller truncated valuation fixed at its residue representative and solve the other exactly by division. The congruence is exactly what puts the result in its required window. If both residues are zero, choose t=p^r and s=D/p^r; P is precisely the required divisibility by p^(2r). Since D≠0 these factors are nonzero.

At an odd prime, t=u−v and s=u+v are an invertible change of variables over the local integers. At 2 the changes in the two factors in units of 2^k must have the same parity, since they are U−V and U+V. Specifying that common parity cuts the allowed pair into the two displayed product windows with modulus 2^(k+1). Conversely, factors in either window reconstruct the requested root marks by halving. The original edge congruences then recover the x mark.

**One further lift can miss the obstruction.** With parents a=28,b=1, p=3, k=2, x₀=8 and both roots marked 0, both edges pass mod 9, and a first lift even passes mod 27 (x≡26). But D=27 is not divisible by 81; two roots divisible by 9 cannot have squared difference 27.

**Global placement after this local step.** If the tests pass at every prime of the integer modulus, choose one local nonzero factor t for each prime. Sufficiently close p-adic approximation preserves the root marks and integrality of x, u and v via the two-contact rational formulas. Choose t also in the real rank interval and separately avoid unwanted earlier contacts at primes outside the modulus, as in the Schur/CRT compiler. CRT with a large denominator prime to those primes gives the simultaneous rational parameter. Clear reduced denominators by an integer Q≡1 mod m and scale all labels by Q²; both the label and signed root marks persist. This is a per-step criterion given the actual earlier labels; if a later step imposes singular tests on their higher digits, those are additional persistence constraints.

**Finite check.** Enumerating every root-residue pair and every difference mod p^(2k) at odd primes or mod 2^(2k+2) at 2 gives 415,364 exact tests for (p,k)=(2,1),(2,2),(2,3),(3,1),(3,2),(5,1),(5,2), with exact agreement with the criterion. This is a sanity check; the product-window argument is general.
