# G₂ decimal fibers are exactly the literal root-clock fibers

Let a,b be positive, take D=(a,b,a+b,2a+b,3a+b,3a+2b), and put P(X)=∏_{d in D}(1−X^d). Let C be the decimal Cantor set with digits 6 and 7. For x,y∈C write e_n for their digit difference at digit n+1, and S for forward shift. Then

    P(10)x = P(10)y mod 1     iff     P(S)e = 0.

In particular the carry gap in the [six-phase literal census](./g2-root-clock-six-phase-exact-bounded-census.md) is closed for this filter at all strides, not just on the diagonal. This follows by proving denominator descent and then lifting on actual CRT product cells; the twelve-mark direct norm bound is not needed.

## Denominator descent

Let z=x−y. One direction of the statement is immediate since S on signed digits represents multiplication by 10 modulo integers. For the converse, z=u/q reduced (if zero take q=1), and q divides the product of the integers R_i=10^{d_i}−1. Every centered tail t_n of 10^n z belongs to I=[−1/9,1/9]. Set T=lcm_i d_i and let Q=lcm_i R_i. We prove q|Q.

First q|10^T−1. Every divisor prime p of q divides 10^T−1. If e=v_p(q)>w=v_p(10^T−1), the powers of 10^T modulo p^e run over the full coset of the identity mod p^w, by the order formula for an odd prime (2 and 5 are absent). Raise 10^T further to the lcm of its primary orders at all other primes dividing q. Those orders are powers of primes other than p, so the p-grid stays full while all other components freeze. The resulting equally spaced p^{e−w} points modulo one cannot fit in I.

Write h=gcd(a,b). The normalized periods d_i/h are values of the six primitive linear forms at the coprime pair (a/h,b/h). The gcd of any two divides the determinant of the forms, and the absolute determinants are 1, 2, or 3. Call p exceptional if e=v_p(q)>max_i v_p(R_i). Its order o=ord_p(10) divides at least two periods: otherwise the product of the R_i has only one p-contributing factor. Also p≥7: 2 and 5 are absent, and for p=3 the order is one, so LTE gives v_3(10^T−1)=max_i v_3(R_i).

For exceptional p, at most one normalized period is divisible by p. Exactly one, call its unnormalized period H, must have v_p(H)>v_p(h). Indeed if none did then all periods containing the order o would, by LTE, have v_p(R_i)=v_p(10^T−1), contrary to exceptionality. Further o does not divide H: otherwise H would already realize the full valuation v_p(10^T−1). Put K=T/p^{v_p(T)−v_p(h)}. All periods except H divide K, and o also divides K (being prime to p). At least one non-H period contains o, and hence v_p(10^K−1)=max_i v_p(R_i)<e. In the primitive case the only possible exceptional p are 11 and 37, since o divides a pairwise gcd and so is 1, 2 or 3.

Now decompose z modulo one into reduced primary rational components. Assign each nonexceptional component to an R_i divisible by its denominator, making a d_i-periodic term. Keep each exceptional component separate. For fixed p as above, every other exceptional component, say at l≠p, is K-periodic: ord_l(10) divides two original periods, at least one of which is not H, so ord_l(10)|K, and the additional l-primary power of the order is unchanged when removing a power of p from T.

Compare the centered tails t_(n+H) and t_n on n=kK. Their difference lies in [−2/9,2/9]. The assigned H-periodic terms cancel; all other assigned terms and all other exceptional terms contribute constants modulo one. The remaining p-term is multiplied by the p-unit 10^H−1, and its orbit on times kK is a full equally spaced grid with at least p points because its denominator valuation e exceeds v_p(10^K−1). No translate of that grid fits in a closed arc of length 4/9. Thus p cannot be exceptional and q|Q.

The first denominator test alone is genuinely insufficient: (a,b)=(3,1) allows an extra 11 at the level gcd(P(10),10^T−1) versus Q (H=11, K=420); (14,9) allows an extra 37 (H=37, K=492660). The two-tail comparison removes them rather than assuming them absent.

## Literal lift after denominator descent

Represent t_n modulo one as a sum of d_i-periodic functions by assigning the primary fractions to R_i. Let L=lcm_{i<j} gcd(d_i,d_j) and g_i=gcd(d_i,L). For each fixed r mod L, the available local residues n mod d_i form a complete product, restricted only by congruence to r modulo g_i. On a fiber, change one residue at a time. Its effect on t_n has a predetermined value modulo one, depending only on those two local residues; the actual effect is unique since it belongs to [−2/9,2/9], an interval of length less than one. Starting from a reference tuple for each r gives an exact real additive lift on that product. A reference for factor i can depend only on r mod g_i, so each private correction is genuinely d_i-periodic. The real reference baseline is L-periodic.

For G₂ the normalized L is 2 or 6 and divides one normalized period, by the parity-pair and ternary-triple calculation in the literal note. Scaling by h preserves that property: L divides a period. Thus the reference baseline, too, is absorbed into one root clock. The tails are a sum of real d_i-periodic functions. The signed digit difference e_n=10t_n−t_(n+1) is also such a sum, proving P(S)e=0. The effect is stronger than bounding carries by ±1: there is no residual requiring either of them.

## Checks and limits

At (1,1), Q=12,331,976,679 and T=60. Enumerate signed decimal prefixes P_0 using exact hulls [(9P_0−1)/(9·10^k),(9P_0+1)/(9·10^k)]. Prune hulls containing no u/Q and stop splitting when only one remains. Testing its centered orbit leaves 1029 signed words, all in the literal kernel. Counts by exact period 1,2,3,4,5,6,10,12,15,20 are respectively 3,6,24,72,240,12,60,72,180,360. These count signed differences, not the 52 binary kernel words.

[The exact finite common-anchor work](https://github.com/eliottcassidy2000/math/commit/6b22f5004006c5891754bf153e15e506a95c10ac) also keeps two tails in a common short arc. Here the common observation is the pair of actual tails separated by H; taking arbitrary separate lifts would lose the cancellation of the H-clock. This is an exact statement for G₂ fibers, not a supply of such fibers for π. The consecutive-prime half-gap tape obstruction from the literal census now transfers to decimal equalities for any signed tape extension with that binary tape as its signed digit difference.

Archive analogues: [toothpick generation vs quotient](https://github.com/eliottcassidy2000/math/blob/975a9b2e04182e87c7a75276e38201bd1326d0d2/05-knowledge/results/perron_toothpick_klein_S315.out); [Faulhaber reflected odd moments](https://github.com/eliottcassidy2000/math/blob/975a9b2e04182e87c7a75276e38201bd1326d0d2/04-computation/faulhaber_odd_moment_ocf_bridge_codex.py); [convex crossing count beyond the score observer](https://github.com/eliottcassidy2000/math/blob/975a9b2e04182e87c7a75276e38201bd1326d0d2/05-knowledge/results/conn_verify_crossingroad_kps-Sx-wf.out). AI-assisted.
