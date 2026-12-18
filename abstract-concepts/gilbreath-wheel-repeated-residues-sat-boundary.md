# Repeated offset residues turn the finite splitting wheel into a SAT problem

The [Hall test](https://github.com/eliottcassidy2000/math/blob/1be8cd66101e02d15aaf00788fe532a21a20dde2/research/gilbreath-quadratic-block-repair-optimal-switch-rate.md) assumes that all allowed offsets are distinct modulo each wheel prime. Dropping that assumption gives an exact covering criterion, and deciding it is NP-complete when the wheel and integer alphabet are inputs. This is a modular decision statement, not a separation of complexity classes or a prime-run result.

## Exact generalized obstruction

For a fixed nominal quadratic F, finite offset set E and finite bank P, form at each p the available buckets
```
C_(p,b) = {e in E : e ≡ b (mod p)},   with F(x) ≡ −b soluble mod p.
```
Include an empty choice if desired. There is a single index i where every allowed offset yields an endpoint divisible by some wheel prime iff selecting at most one available bucket per prime covers E. Necessity is immediate from b=−F(i) mod p. For sufficiency, choose a root for every selected bucket, then use CRT on those roots at distinct primes. If buckets are singletons this is exactly Hall's matching test; treating a repeated bucket as a single matched offset can be wrong.

## NP-complete already for one quadratic and just two useful buckets per prime

Keep F(i)=i²+1 fixed. Given a CNF instance, discard tautological clauses and give each variable j its own distinct odd prime p_j. A clause is represented by one even nonnegative integer offset. At p_j prescribe its residue by the following rule:
```
positive occurrence of variable j:   e ≡ −1  (requires i²=0)
negative occurrence of variable j:   e ≡ −2  (requires i²=1)
no occurrence of variable j:         e ≡ −1−η_j  (requires i²=η_j)
```
Here η_j is any quadratic nonresidue modulo p_j. The third bucket never becomes active, so each prime has exactly the two possible useful labels, true and false (either bucket can be empty if that literal never occurs). CRT with parity constructs all the clause offsets. If several offsets would otherwise be equal, add different multiples of twice the prime product, making them distinct without changing their prescribed residues. Prime generation and CRT take polynomial time in the formula length: the first O(number of variables) primes can be sieved within a polynomial bound, and the modulus has polynomial bit length. An empty clause receives only nonresidue prescriptions, as needed.

If a truth assignment satisfies the formula, choose i≡0 at true variables and i≡1 at false variables. CRT gives a single index, and every clause offset is then vetoed by a prime associated to a true literal. Conversely a simultaneous veto gives a partial assignment: i²=0 is true, i²=1 is false, and any other class can be assigned arbitrarily because it vetoes no clause. Every clause has an active bucket, so the assignment satisfies it. Membership in NP follows by certifying one root residue per prime and checking each offset. Evenness and positivity of the alphabet can be imposed without affecting the reduction.

Thus the corresponding universal question “every index has at least one repair” is coNP-complete for variable wheel banks. None of the inputs or certificates requires an actual prime value of F(i)+e. Fixed alphabets, distinct residues at each prime, and the physically bounded arithmetic families in the Gilbreath work are different regimes.
