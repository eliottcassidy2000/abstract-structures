# Two affine endpoint phases break the square-root exceptional-set bound

Fix a tape as in the [affine endpoint splitting clock](https://github.com/eliottcassidy2000/math/blob/ec13a9afde23dd1966fe1c357059c5ebd0720cbd/research/fermat-gilbreath-affine-prime-endpoints-splitting-clock.md). The phase r endpoint at block t is
```
f_r(t)=A+4ht²+(B−4h+rh)t+s_r,
Δ_r(A)=(B−4h+rh)²−16h(A+s_r).
```
Choose two phases whose discriminants differ by a nonzero constant K (the phases are from the same fixed tape). For fixed C>2 and any ε>0, the number of starts X≤A≤2X with **both** phases prime through ceil((log X)^C) complete blocks is
```
O_(tape,C,ε)(X^(2/(C+2)+ε)).
```
In particular the same bound holds for all-phase runs and beats the square-root exponent for every C>2. This controls actual prescribed prime endpoints, not only allowed wheel starts. It does not control the exceptional starts individually or assert that endpoints are consecutive. For the drift-30 tape (18,523272,23), phases 0 and 1 have Δ_1−Δ_0 = −125587260.

## 1. Count squarefree cores, not starts

Set Y=(log X)^C. As in the splitting clock, at every prime p in (Y/2,Y] outside the fixed divisors of 2h, all admissible starts have (Δ_r(A)/p)=−1 for both selected phases. Indeed any square including zero supplies a root at a block index <p, and the corresponding endpoint exceeds p. Write −Δ_r(A)=d u² with d positive squarefree; both discriminants are negative for sufficiently large X. The cores satisfy (−d/p)=−1 throughout the bank, since the original symbols are nonzero.

For 1≤D≪X, the number of such cores up to D is at most D^(1/C) X^ε for every ε>0, with uniform implied constants. Let J be the number of bank primes. Put b=floor(log D/log Y) and take the B_0=binom(J,b) distinct products n formed from b different bank primes, all ≤D. On every surviving core, each (−d/n) is the same sign (−1)^b. The sum over products has absolute value B_0.

Apply [Heath-Brown’s quadratic large sieve, Theorem 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa72/aa7234.pdf#page=2). More explicitly, partition d=2^e d' with e=0 or 1 and d' odd, and split d' and n into their mod-4 classes. Reciprocity changes (d'/n) to (n/d') with a constant sign per pair of classes; the factor (−2^e/n) is put into the coefficient of n. Each sum has coefficient square norm at most B_0, and combining the finitely many classes gives
```
number of cores × B_0² ≪_δ D^(1+δ) B_0
```
for every δ>0. With J asymptotic to Y/(2 log Y), and b≤O(log X/log log X), the elementary estimate binom(J,b)≥(J/b)^b gives log B_0 ≥ (1−1/C)log D − o(log X), uniformly in D≪X. For b=0 this statement still holds because D<Y. These bounds prove the core count. In particular, for squarefree −Δ_r(A) alone the start count is O(X^(1/C+ε)).

## 2. Two small cores force a Pell equation

Write −Δ_0=d u² and −Δ_1=e v², relabeling the chosen phases as 0 and 1; then d u²−e v²=K, up to the choice of sign for K. For each fixed pair d,e≪X this has O_(K,ε)(X^ε) possible positive pairs at the specified height. Here are details to make the dependence on the fields uniform.

If d=e, factor d(u−v)(u+v)=K and use K≠0. Otherwise de is not a square. Set x=d u and consider the algebraic integer α=x+v sqrt(de) in the real quadratic field Q(sqrt(de)). Its norm is the nonzero integer dK. The number of integral ideals of norm |dK| is at most τ(|dK|), by prime-ideal factorization (at a split rational prime with exponent j there are j+1 possibilities; inert and ramified primes give no more). For any one ideal, its generators differ by units. Both absolute real embeddings of every candidate are bounded by a fixed power of X, and the norm gives reciprocal lower bounds. A real quadratic unit greater than one in absolute value is at least the golden ratio: its trace is integral when it has norm ±1. Thus each ideal gives O(log X) possible generators in this range. The divisor bound finishes the estimate; no class-number bound or uniform existence of Pell solutions is assumed. Each solution determines at most one start because Δ_0 is affine in A with nonzero slope.

## 3. Balance the two tests

For cores at most Z in both phases, Section 1 and the Pell estimate bound the number of starts by Z^(2/C) X^ε. If at least one core is greater than Z, group the larger core dyadically. A core of size D yields at most O(sqrt(X/D)) allowable square multipliers and hence starts. Section 1 and C>2 give a geometric sum with bound X^(1/2+ε) Z^(1/C−1/2). Setting Z=X^(C/(C+2)) balances these terms; rescale the internal ε throughout to get the stated bound.

## Archive bridges

- [Code to sphere-packing chain](https://github.com/eliottcassidy2000/math/blob/7207e482906555e51f7315f95ef5b63c5349bb62/07-reflections/sphere-packing-eight-twentyfour.md): its code-to-lattice step retains a concrete carrier beyond a weight census; similarly the squarefree-core sieve must be followed by a lift back to the integer height. No implication from packing is used.
- [Collatz value-time poset and residual DAG](https://github.com/eliottcassidy2000/math/blob/29edafbab74c8042d264f5abbab28eec28c43b05/05-knowledge/results/collatz_posets_dags_zeta5_20260927.md): a surviving symbolic code does not specify a common orbit. Here Pell compatibility is the literal common-start check.
- [Gaussian eighth harmonic](https://github.com/eliottcassidy2000/math/blob/5acd728016781a6507370967d147b36278989e81/05-knowledge/results/gaussian_eighth_harmonic_e8_trace_clock_20261130/README.md): its dyadic trace keeps separate odd and even data; here the squarefree core's factor of two is kept as a character twist rather than dropped.
