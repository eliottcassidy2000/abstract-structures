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

## Counting vetoes is #P-complete up to an explicit power of two

Use primes at least 5 and use the two **nonzero** distinct squares 1 and 4 for true and false instead of 0 and 1, so each useful choice has exactly two possible root residues. Add a private partner y_j for every original variable x_j, and append the two clauses (x_j∨y_j) and (¬x_j∨¬y_j). These clauses force both variables to choose a useful root class: if one is inactive, the other cannot satisfy both. The pair must choose opposite truth values, and every original assignment has exactly one extension to the partners. For a formula on n original variables, CRT therefore gives exactly 2^(2n) distinct vetoing indices per satisfying assignment, modulo the prime product. This proves #P-hardness under a polynomial-time reduction dividing the answer by 2^(2n). It is in #P: guess the unique bit representation of an integer in [0,∏p), and verify the veto condition. The corresponding exact density differs from this count by the known prime product.

For a small check of the original decision reduction, use primes 3,5 for x,y. The formula (x∨y)∧(¬x∨y)∧(¬y) gives the even alphabet {14,4,18}; there are no simultaneous vetoes in the 15-index period. Drop the second clause (offset 4) and i=6 is a vetoing index: F(6)+14=51 is divisible by 3 and F(6)+18=55 by 5.

## No repeated residues: decision is easy, but counting is still hard

In the distinct-residue regime, Hall decides existence in polynomial time. Exact counting is nevertheless #P-complete under polynomial-time counting reductions, even with the same fixed quadratic F(i)=i²+1 and equally many primes and offsets.

Given a bipartite graph with n vertices on each side, give its left vertices distinct primes p>2n+1 and right vertices one offset each. At each p choose n distinct residues for −1−e, with a distinct **nonzero square** for each neighbor and a distinct nonsquare for each nonneighbor. There are enough of both. Prescriptions at different primes combine by CRT, with parity again making all offsets even. At a veto index every offset must be hit and each prime can hit at most one, so the incidence is a unique perfect matching. Conversely each perfect matching gives exactly 2^n indices in the period, since every edge has two roots and CRT combines them. Thus the count divided by 2^n is the permanent of the supplied 0/1 adjacency matrix, which is #P-complete to compute by [Valiant's theorem](https://www.sciencedirect.com/science/article/pii/0304397579900446). For the two-by-two complete graph, primes 5,7 and offsets 68,30 give exactly eight veto indices modulo 35, independently checked. This separates the cost of detecting a modular veto from measuring its exact density, even before the Hall assumptions fail.
