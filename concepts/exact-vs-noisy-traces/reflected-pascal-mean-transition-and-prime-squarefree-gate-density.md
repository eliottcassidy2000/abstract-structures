# Reflected Pascal mean transition and an isolated prime reused twice

## Gilbreath: the crossover at 2^(m/3) defects

Use the fixed-endpoint model from [the reflected-defect moment law](https://github.com/eliottcassidy2000/math/blob/0526128a74fc479a85e7ce58c9f599920295317c/research/gilbreath-reflected-pascal-defect-moments-all-sizes.md). On the binary strip of length 2^m, choose exactly k of the N=2^(m−1)−1 eligible reflected pairs uniformly. Let W be the total number of differing boundary reports and set

```
L_m(k) = k (3^m − 2^(m+1) + 1)/N.
```

This is the expected *incidence count*, before cancellations among multiple hits of a report. For fixed real u and log₂ k = m/3 + u sqrt(m) + o(sqrt(m)), the exact transition is

```
E W / L_m(k) → Φ(−3u/sqrt(2)),
```

where Φ is the standard normal distribution function. In particular the ratio tends to 1 uniformly for 1≤k≤2^((1/3−ε)m), and tends to 0 uniformly for 2^((1/3+ε)m)≤k≤N whenever that range is nonempty. At k asymptotic to 2^(m/3), half the linear mean survives.

Use the ordinary Lucas depth address s of Hamming weight r, the complement of the indexing in the cited note. For r<m, a read touches w_r=2^r−1 eligible pairs: one address from each pair is contained in s, and the zero address is removed because endpoints agree. At r=m, both members of every pair are contained, so the report is always zero. If J counts the selected defects among those w_r pairs, then μ=E J=kw_r/N. The report is 1 exactly when J is odd. For μ>0,
```
1 − (k−1)(w_r−1)/(N−1) ≤ Pr(J odd)/μ ≤ min(1,1/μ).
```
The lower bound uses 1_{J odd}≥J−J(J−1); the upper uses 1_{J odd}≤J and ≤1.

The normalized mean is the average of this ratio against the depth weights binom(m,r)(2^r−1), 0≤r<m. Those weights have total 3^m−2^(m+1)+1, and their normalized distribution differs from Bin(m,2/3) by O((2/3)^m) in total variation: restore the subtracted binomial weights and the top address to get exactly binom(m,r)2^r. On this tilted law the central coordinate is r=2m/3+s sqrt(m), with limiting s normal of variance 2/9. There log₂ μ=(u+s)sqrt(m)+o(sqrt(m)), uniformly on a fixed bounded window for s. The ratio tends to 1 below s=−u and 0 above it by the two bounds. The shrinking relative crossing zone has vanishing mass by the binomial CLT. The uniform statements away from the window follow by the same bounds and binomial concentration on |r−2m/3|≤εm/2. This sharpens the previous small-k linear range but assumes uniform defect sets, not random or equidistributed prime gaps.

## Hardy–Littlewood lane: make the reused coordinate exactly twice-used

The [same-shore construction](https://github.com/eliottcassidy2000/abstract-structures/blob/c7d9d450b6f33e78ea9db1246b4424a79d601082/concepts/exact-vs-noisy-traces/affine-four-type-pascal-and-pooled-same-shore-privacy.md) uses a≡3 mod 4, b=2a−1, c=(a−1)/2 and q=abc. [Hardy's sequel](https://github.com/eliottcassidy2000/math/blob/9242023cde7235b606c0f6fc28612cfd732da11d/research/hardy-twin-pooled-same-shore-sharp-privacy-with-squarefree-gates.md) allows infinitely many carrier primes p passing all four squarefree quotient tests at every fixed squarefree q in that family. Impose one extra condition: b is prime. Then, for large p, the carrier p appears **exactly twice** in the entire pooled octave, not merely in two exhibited rows.

Indeed take X=(bp+1)/2 and Y=p−1. Any occurrence tp of p is an endpoint, so b/2<t≤b when p>3. The cofactor t must be odd. A qualifying row implies b|t(tp+2e) where e=+1 for a left endpoint and −1 for a right endpoint. The main progression has ap≡−2 mod b. Since b is prime, a left endpoint forces t≡0 or a mod b, giving just the two constructed occurrences. For a right endpoint the choices are t≡0 or −a mod b. Here b−a=a−1<b/2, so only t=b is possible. But modulo a it would require bp−2≡0, whereas the progression has bp+2≡0. It would give a|4, impossible. This excludes a third occurrence even before any squarefree quotient gates; applying those gates preserves exactly the two.

There are infinitely many squarefree moduli with prime b. In fact among primes b≡5 mod 8, requiring a=(b+1)/2 and c=(b−1)/4 squarefree has limiting fraction
```
product_{ℓ>2 prime} (1−2/[ℓ(ℓ−1)]) >0.
```
For each odd ℓ forbid precisely b≡±1 mod ℓ², both reduced classes. Apply the prime number theorem in fixed progressions to finitely many primes. For Z<ℓ≤B^(1/4), the [Brun–Titchmarsh bound](https://www.math.columbia.edu/~goldfeld/Brun-Titchmarsh.pdf) in the two reduced classes modulo 8ℓ² gives O(B/(Z log B)) total exceptions for b≤B. Above B^(1/4) sum the unrestricted integer bounds O(B/ℓ²+1) up to O(sqrt B), obtaining o(B/log B). Pairwise coprimality then makes q squarefree. For each such b, Hardy's carrier-prime result supplies arbitrarily large p, and as b grows the ratio q/T³ approaches 1/8 from below. This localizes one repeated random prime coordinate exactly; it does not close deterministic cancellation or rule out three uses in other families.

## Three independent archive transfers

- [Tournament flip-graph spectral program](https://github.com/eliottcassidy2000/math/blob/3556d3778464626131a43e0d6fd42e7dc3147d87/04-computation/flip_graph_spectral.py): the adjacency sampling measure should not be silently substituted for the uniform vertex measure. In the Pascal mean the analogous reweighting is explicit: report incidences tilt the depth Hamming weight from 1/2 to 2/3.
- [Frozen graceful-tree fibers](https://github.com/eliottcassidy2000/math/blob/c4f10435c2a269b569ad0811b799795369a1b9dc/05-knowledge/results/graceful_factorial_fibers_20261019/GRACEFUL_FACTORIAL_FIBERS.md): an attachment must retain an available marked position. The prime b here restricts a carrier to those few marked residues and supplies an exact third-position exclusion.
- [Fibonacci substitution and Pisano/rotation exploration](https://github.com/eliottcassidy2000/math/blob/6b1cec638786ef21c2d6d9bd81426818f7cd80ee/04-computation/fibonacci_word_ergodic.py): symbolic generation and its frequency law are distinct. Here the exact Lucas incidence determines the tilted frequency law, while the conjecture still requires knowing which defect sets the prime input can generate.
