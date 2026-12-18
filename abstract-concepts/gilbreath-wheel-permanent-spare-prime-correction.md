# Spare primes: how many matching witnesses describe one wheel veto?
   
The balanced [Hall/permanent result](https://github.com/eliottcassidy2000/abstract-structures/blob/62aa72449e4a22c70ae13098b1b0c646924bd430/abstract-concepts/gilbreath-wheel-repeated-residues-sat-boundary.md) counts each veto once. Here is an exact correction after adding primes, for any distinct-residue offset bank. This is a wheel result, not a prime-run or Gilbreath theorem.

Let n offsets be prescribed and let m≥n distinct primes form a wheel of modulus M. Each prime p selects at most one offset e on a residue; write a(p,e) for the proportion selecting e, and q(p)=Σ_e a(p,e). A uniformly sampled index mod M makes the prime outcomes independent. Let C(e) count primes hitting e. The number of witnessing matchings at that index is Z=∏_e C(e); the veto density V=P(Z>0). The rectangular weighted permanent S=Σ_f w(f), where f is an injection assigning one prime to each offset and w(f)=∏_e a(f(e),e), is E Z.

## Exact correction and deterministic bounds

For S>0, choose f with probability w(f)/S. Fix its prime outcomes to their named offsets, and sample all unused primes independently as before. This samples the index with probability proportional to Z: its original probability is multiplied by Z/S. Hence V/S=E_f E[1/Z | f]. If Y unused primes hit any offset, then Z=∏_e(1+extra hits at e) ≤2^Y. In particular,
   
    Σ_f w(f) ∏_{p unused by f} (1−q(p)/2) ≤ V ≤ S.
   
For exactly one spare prime this lower bound is equality: a further active prime doubles the witness count, or an inactive one leaves it unchanged. It is also equality for zero spare primes. If r=m−n and every prime is at least B, then for a genuine quadratic q(p)≤min(1,2n/p), so (1−min(1/2,n/B))^r S ≤ V ≤ S. In particular rn/B=o(1) is a uniform relative-error regime whenever S>0; no primality asymptotic is required. If S=0 then Hall fails and V=0.

A product integral gives the exact multiplicity correction beyond one spare prime. Conditional on f, write 1/(1+d)=∫_0^1 t^d dt for each offset. Independence yields
   
    V = Σ_f w(f) ∫_[0,1]^n ∏_{p unused by f} [1−q(p)+Σ_e a(p,e)t_e] dt.
   
For two spare primes p and l the factor equals (1−q(p)/2)(1−q(l)/2)+Σ_e a(p,e)a(l,e)/12. The extra term comes from two spare primes hitting the *same* target: it produces three witnesses instead of four.

## Sharp small replay

For F(i)=i²+1, primes 5,7,11 and offsets 768,380, the negative constant terms −1−e are 1 and 4 modulo 385. Each prime has two residues for each offset. The rectangular permanent counts 92 witnesses over the wheel, but exactly 44 distinct residues veto both offsets. The other 48 are duplicate witnesses. Independently enumerated all 729 local two-target cardinality matrices with entries 0,1,2 for this wheel (280,665 residues): every case agrees with the one-spare formula. The exact replay only needs to assign the first a(p,1) residues to target 1, the next a(p,2) to target 2; CRT makes the count independent of where those classes sit.

Three archive lenses, not transfers of their theorems: [Catalan/Motzkin endpoint recursion](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/04-computation/catalan_motzkin_23.py) distinguishes a counted path from its endpoint; [norm-three Pell clocks](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/research/fermat-prime-membership-in-norm-three-pell-clock.md) separate per-prime membership from the global squarefree filter; [level-seven tournament cables](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/05-knowledge/results/tournament_symmetry_level7_20261206/README.md) distinguish an abstract symmetry group from its specific marked actions. Here it is the matching and the witnessed residue that must not be conflated.
