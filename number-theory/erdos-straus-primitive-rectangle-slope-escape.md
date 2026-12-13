# Erdős–Straus as a marked primitive rectangle graph

For an odd prime p, encode an Erdős–Straus decomposition of 4/p by a marked edge (u,v) of a bipartite visibility graph: u,v are positive coprime integers. The geometric edge is a primitive rectangle of doubled area parameter 4uv and side-sum u+v. Its mark is a positive divisor m of u+v, with one of two orientations. This reorganizes the Type I/II parametrizations of [Elsholtz–Tao](https://www.cambridge.org/core/journals/journal-of-the-australian-mathematical-society/article/counting-the-number-of-solutions-to-the-erdosstraus-equation-on-unit-fractions/A1AB4837F744ED30E0F1243E65C2B646). The point of the graph is an escape theorem: **no fixed collection of primitive slopes suffices**, regardless of how far every rectangle may be stretched by its scalar parameter.

## Exact dictionary

Let A=4uv and take m|u+v. Activate one of the edges if:
- **Type I (one denominator divisible by p):** mp≡−1 mod A. Set k=(mp+1)/A and g=k(u+v)/m. The denominators are gu, gv, pkuv.
- **Type II (two denominators divisible by p):** p≡−m mod A. Set k=(p+m)/A and g=k(u+v)/m. The denominators are kuv, pgu, pgv.

The formulas give positive integer denominators. In Type II, p≥2kuv because m≤u+v≤2uv, so the first denominator is not divisible by p. In Type I, the formula forces p∤kuv. The two denominators gu and gv cannot both be divisible by p, since then all three would be and multiplying by p would give 4 as the sum of three unit fractions. As p∤uv, it follows that p∤g and both gu, gv are prime to p.

Conversely, at least one denominator is divisible by p by reduction modulo p after clearing denominators; not all three can be, by the preceding bound. For exactly one write the p-multiple as pz and the other two as gu,gv with gcd(u,v)=1 and p∤guv. Then g(4z−1)uv=pz(u+v); coprimality forces uv|z. Write z=kuv. Now g(4kuv−1)=pk(u+v), so 4kuv−1=pm, and gcd(m,k)=1 implies m|u+v. For exactly two write the p-multiples as pgu,pgv. Setting m=4x−p, where x is the denominator prime to p, gives mguv=x(u+v). Thus x=kuv and mg=k(u+v). Again gcd(m,k)=1 (because p∤x), yielding m|u+v. This proves exhaustiveness. A proof for prime denominators would imply the conjecture for all n≥2 by scaling by n/p.

## Uniform slope escape

For integer B≥1 put M_B=4·lcm(1,…,B). Every rectangle with max(u,v)≤B has 4uv|M_B because u and v are coprime. Now take p≡1 mod M_B. Either activation test for such a rectangle would require m≡−1 mod 4uv. But 1≤m≤u+v≤2uv<4uv−1. **No marked edge of height ≤B can activate.** The entire residue class is missed by every construction with bounded primitive coordinates, not just by one chosen collection of congruence identities. There are infinitely many primes in each class, so bounded slopes cannot prove the conjecture. By [Linnik's least-prime theorem](https://arxiv.org/abs/0906.2749) one can choose p≤C M_B^L. Since log lcm(1,…,B)=O(B), this yields infinitely many primes for which *any solution that exists* has primitive height max(u,v)≥c log p. They can be chosen to grow without bound because a positive prime equal to 1 modulo M_B exceeds M_B. This is a conditional statement about a solution's geometry, not a proof of existence or a counterexample.

For a constructive subgraph, the Type II edges with u=1 and k=1 exist exactly when p+4 has a divisor D≡3 mod 4. Indeed v+1=sm gives p+4=(4s−1)m; conversely put s=(D+1)/4, m=(p+4)/D and v=sm−1. Equivalently p+4 has a prime divisor congruent to 3 mod 4. This illustrates why activating edges depends on the arithmetic of a diagonal, not just proximity to a continuous curve.

## Finite checks

An independent brute-force replay of all 61 odd primes through 300, looping over the two smallest denominators and solving for the third, gives the same minimum primitive height as the visibility graph. Across odd primes ≤50,000 the successively attained record heights are:
```
3	1	II	1	1	1	1
5	2	II	1	2	3	1
17	5	II	1	5	3	1
241	14	I	9	14	23	11
1201	17	I	1	17	3	53
2161	21	I	1	21	11	283
2521	29	I	1	29	15	326
8761	38	I	9	38	47	301
20521	59	II	29	59	11	3
```
Columns are p, minimum height, edge type, u, v, m, k. For example p=241 needs height at least 14, and the recorded edge gives (1188,1848,334026). The first-column lower bounds are finite checks only; the prime-progression escape theorem above is unconditional.

Starting geometry for further work: add rectangles in height layers, retain the two marks, and ask how the missing residue classes contract with height. Plain local coverage at a fixed height cannot finish by the escape theorem. The archive's [base-42 CRT reduction](https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec) is a complementary finite lane, not a global proof.
