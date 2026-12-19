# Rule 90 carry entropy enclosure: an exact polynomial prefactor

For the public Rule 90 radial/distance measure, let U_n and L_n be the next-bit entropy conditioned on n displayed bits, without and with the initial carry, respectively. They use base-2 entropy. The [previous determinant and Farey bounds](https://github.com/eliottcassidy2000/abstract-structures/blob/570ec5b1a767efe936558ed461c2c1fb263130f7/abstract-concepts/rule90-strip-distance-information-dimension.md#sharp-exponential-rate-of-the-entropy-enclosure) fixed the exponential rate at 1/3. The [small-box totient census](https://github.com/eliottcassidy2000/math/blob/7eb14df1e73ffa2e1a23749168054b91e9e0eea9/research/rule90-distance-exact-small-box-multiplicities.md) suggests keeping the entire primitive row, not just the row sum. This gives
```
U_n - L_n = 3^(-n) n^(-2) (C + O(1/n)),
C = [1 + 2 sum_{a,b >= 1, gcd(a,b)=1}
             1/((a+b)(2a+b)(a+2b))] / (4 ln 2).
```
Summing through a+b=1024 gives 0.4807005263 before the positive tail, bounded above by 1/(4096 ln 2). The statement concerns the enclosure width, not a convergence rate for either endpoint separately to a specified leading constant, and not the Rule 30 center or prime-gap folds.

## Terminal runs and a summable bound

Use the two integer row additions starting at the identity, with one addition per symbol, so the actual emission word is traversed in reverse. For row sums (s,t), the children are (s,s+t),(s+t,t). These pairs are coprime and occur at unique addresses, by subtractive Euclid. Put A_j = sum max(s,t)^(-3) over depth j. All-constant words contribute 2/(j+1)^3 for j>=1. An initial run of length a>=1 followed by a switch gives a coordinate pair (a+1,a+2) up to order, dominating (a+1)(1,1); additions preserve coordinatewise order. Therefore
```
A_j <= 2/(j+1)^3 + sum_{a=1}^{j-1} 2 A_{j-a-1}/(a+1)^3.
```
The kernel sum K=2(zeta(3)-1)<1. Summing truncated inequalities first shows sum A_j < infinity. Choose a small fixed epsilon>0 with K/(1-epsilon)^3<1. Inductively bound A_j by D/(j+1)^3: terms a+1 <= epsilon(j+1) use the induction and contribute at most KD/((1-epsilon)^3(j+1)^3); the remaining terms are bounded by 2 sum A_i/(epsilon(j+1))^3. Taking D large proves A_j=O((j+1)^(-3)).

Split a word into its trailing run of length k>=1 in row-addition order and the prefix of length j=n-k. With nonempty prefix the frozen row has just been increased, so it has the larger sum s; write t<s for the other sum at that point. The trailing run ends at (s,t+ks), with the order reflected if needed. The empty prefix gives two possibilities with s=t=1. The scaled Jensen contribution is bounded by 1/[8 ln(2) s^3 k(k+1)] by the determinant estimate. For j>n/2, multiplication by n^2 and summing over k gives O(1/n), from A_{n-k}. This step rules out a hidden contribution from words with only a short trailing run.

## Curvature retains the frozen row

If the frozen row is (a,b), its next-bit prediction is p=(2a+b)/(3s) with s=a+b. The other prediction is within 1/[3s(t+ks)] by determinant one, so the second derivative of binary entropy in the two-point Jensen formula is -1/[ln(2)p(1-p)] + O(1/k), uniformly. Including word mass, the second-order factor before dividing by 3^n is 1/[36 ln(2)p(1-p) s(t+ks)(s+t+ks)]. For j<=n/2, after multiplying by n^2 this differs from its limit 1/[36 ln(2)p(1-p)s^3] by O((j+1)/(ns^3)); sum (j+1)A_j < infinity. Extending the limiting sum through all prefixes costs O(n^-2), using A_j. This proves the claimed remainder.

For each positive primitive (a,b) there is exactly one determinant-one nonnegative companion row lying componentwise below it, in each orientation. For top row solve ad-bc=1 with 0<=c<a; then 0<d<=b, and the bottom case follows by interchanging rows and columns. Any such matrix is a product of the two row additions: except for the identity, its rows are comparable componentwise (strictly crossed positive differences would force determinant at least two, except at the identity), and subtracting the smaller preserves determinant one and decreases entry sum. Thus each positive primitive row appears once per orientation as a frozen row with a nonempty prefix. At the empty prefix the two frozen unit rows each contribute 1/(8 ln 2). Substitution of p gives the displayed constant. In contrast, if entropy curvature is replaced by a constant, n^2 sum 1/[st(s+t)] tends to 2 sum phi(s)/s^3 = 2 zeta(2)/zeta(3): the two statistics have genuinely different fine marks.

## Replay

Enumerating all pair words at n=8,12,16,20 gives n^2 sum 1/[st(s+t)] about 3.028120, 3.236127, 3.211838, 3.141533, respectively. Reproduce by recursively visiting (s,s+t) and (s+t,t) from (1,1), accumulating the indicated rational summand at depth n. To bound C truncate its positive series at a+b=N and use (2a+b)(a+2b)>=2(a+b)^2; the remaining tail is at most 1/(4N ln 2). The estimates above do not rely on these numerical checks.

## Three cross-archive tests

- [March tournament cycle-conflict polynomial](https://github.com/eliottcassidy2000/math/blob/e655fb8612b896acf7a333bf1c63ceefe7d15697/04-computation/tropical_cluster_H.py): tropical maximization scores a winning independent-set size, but misses multiplicity. Here the Fibonacci maximizer likewise misses the dominant entropy error: keeping the terminal-run family gives a different asymptotic. Test a near-optimum mass census before replacing a finite sum by its maximum.
- [July sextic monodromy blocks](https://github.com/eliottcassidy2000/math/blob/5aef436ccf4637bef0ecfddf7e483a63ba8572eb/01-canon/theorems/THM-2821-sextic-e3-power-wreath-chebyshev-dihedral-block-lattice.md): the power and Chebyshev carriers share an outer formula but differ in their intermediate quotients. Likewise equal row sums are sufficient for the Farey bound but insufficient for the entropy constant. Explicit test: frozen rows (1,4) and (2,3) both sum to five, but have different curvatures.
- [October Camion and uniform hypergraph lift](https://github.com/eliottcassidy2000/math/blob/8687b790e400b3cce05e980861261d76ada852cc/01-canon/theorems/THM-4750-the-camion-function-strong-tournament-counts-interpolate-p-adically-at-half-speed-fermat-quotient-curvature-wieferich-collapse-second-order-zeros-in-pairs-and-the-camion-limit.md): first-order divisibility and the next curvature term are separate registers. The analogous next test here is to derive the next entropy coefficient rather than substitute the exponent alone; the exact next coefficient would require controlling the second prefix length moment, not just its first moment.
