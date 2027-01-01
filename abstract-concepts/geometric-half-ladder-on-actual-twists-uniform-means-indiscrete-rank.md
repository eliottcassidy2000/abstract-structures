# The geometric half-ladder on actual quadratic twists: uniform means, indiscrete rank

The [binary petal calculation](https://github.com/eliottcassidy2000/each-problem/commit/697003a9004b3d91abbf512c19389c91f68a44ae) in the [norm-cube expansion](https://github.com/eliottcassidy2000/each-problem/commit/653e078e25447296ac8c81758eed4c64b8cd0ee8) has an arithmetic realization. It separates three statements: a clopen count, a sampling theorem, and a pointwise topology. Only the sampling theorem about ranks uses recent preprint inputs.

## 1. A compatible address at every depth

Use positive odd squarefree d≤X with uniform counting measure and

    E_d : y² = x³ − d²x.

Write d_j for bit j of d, starting with d_0=1. Set

    a=d_1,      b=d_1 XOR (1−d_2),      z_i=d_(i+2) XOR b   (1≤i≤m).

These are invertible changes of the m+2 free bits, compatible under truncation. In particular the equal-core event is exactly d≡5,7 mod 8, the negative global root-number classes by [Root numbers and parity phenomena, Thm 3.40](https://arxiv.org/pdf/2303.07883#page=19). Put I=1 on those two classes and 0 elsewhere.

Let A_m be the event that every integer z_i+a−b is binary. Equal core bits allow every petal. Otherwise each z_i must be b. Hence, writing Q=2^(m+3),

    A_m = {I=1} ⊔ {d≡1 or 3 mod Q},
    Pr_X(A_m) = 1/2 + 2^(−m−1) + O(X^(−1/2)).

The error is **absolute and uniform over all m**, even if m depends on X. For any one odd residue modulo a power q of two, expand the squarefree indicator as Σ_{j²|d} μ(j). Only odd j contribute, each giving X/(qj²)+O(1) up to j≤√X. The count is 8X/(π²q)+O(√X); the odd squarefree denominator is 4X/π²+O(√X). Only four progression counts are needed, not all Q/2 cells. Equivalently the ladder masses are exact for normalized Haar measure on the odd 2-adics.

The two extra infinite addresses here are literally d=1 and d=3. Thus the intersection is not the equal-core cylinder, although the discrepancy has zero density. The coding is a choice, not a canonical ordering of elliptic curves.

## 2. What the twist rank input implies

For R(d) equal to analytic rank or Mordell–Weil rank, take as input the respective results in the [October mean-rank preprint, introduction and algebraic moments](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/build/sections/introduction.tex#L9-L98), including its cited density-one analytic/algebraic agreement for the latter case. Its family is **signed squarefree quadratic twists of one fixed curve**, not all elliptic curves by height. No independent verification of that preprint is claimed here.

For analytic rank the functional equation gives R≥I on our sector and equality whenever R≤1. The cited rank-weighted contribution from R≥2 is o(X) on the entire signed family and therefore also here by positivity. For algebraic rank, the density-one agreement and analytic rank densities give R=I off o(X) exceptions here, and the cited bounded second moment on the larger family gives o(X) total weight on those exceptions by Cauchy–Schwarz. Our sector has positive relative density. In either case

    e_X := E_X |R−I| = o(1).

This transfers to **any** selection of indices with probability bounded below, even varying with X. In particular, uniformly in all integers m≥0,

    E_X[R | A_m] = 1/(1+2^(−m)) + O(e_X + X^(−1/2)).

Indeed the numerator for I is exactly Pr_X(I=1), independent of m. The same bound holds for the Wasserstein-1 distance from the conditional rank law to Bernoulli(1/(1+2^(−m))) by coupling R to its own root-number bit. The mean over surviving curves therefore goes **up from one half to one**, while the proportion surviving goes **down from one to one half**. The product stays asymptotically one half. For m=1 these two limits are 2/3 and 3/4.

No relative error on the shrinking two-class exception is implied. For fixed m the mean on this exception tends to zero, but conditioning only there with m growing costs the reciprocal of its probability.

## 3. Unconditional: the actual zero/positive rank quotient is indiscrete

Give the positive odd squarefree parameters their 2-adic topology. Write D₊ for the positive-root-number part d≡1,3 mod 8. **Every nonempty congruence neighborhood in D₊ contains infinitely many rank-zero twists and infinitely many positive Mordell–Weil rank twists.** Thus both colors are dense there. The two-point quotient by rank zero versus rank positive is indiscrete, even on restriction to any nonempty open subset of D₊. It is also indiscrete on the whole parameter space: neither color has open preimage because both meet D₊. This does not say the parameter space itself is indiscrete.

### Rank zero

It suffices to prescribe d≡c modulo Q=2^k, k≥3. For c≡3 mod 8 take primes in that class. For c≡1 mod 8 take d=3p with p prime, p≠3 and p≡c/3 mod Q. Both choices are infinite by Dirichlet. Every prime factor is 3 mod 8, and there are one or two of them. Here is the descent check using [Monsky's formula, (3.2)–(3.3)](https://arxiv.org/pdf/2604.26183#page=4). For these primes D_2=I and D_{−2}=0. The odd Monsky matrix is

    [ I    E+I ]
    [ E     I  ]

over F₂. In the one-prime case E=0. For two primes E has rows (u,u),(v,v) with u+v=1 by quadratic reciprocity, so E²=E. The Schur complement I+E(E+I)=I in both cases. Thus the pure 2-Selmer rank and hence the Mordell–Weil rank vanish.

### Positive rank, with a quantitative bound

In fact **every odd class** c mod Q contains ≫ X^(1/3)/Q positive-rank parameters d≤X uniformly for Q≤X^(2/9−ε) and fixed 0<ε<2/9. Set

    d=u(u−4)(u+4),         (x,y)=(du/4,d²/8).

For odd u>4 the point satisfies the equation identically and is nontorsion by Nagell–Lutz since x is nonintegral. The polynomial u³−16u permutes odd residues mod Q: it fixes them mod 2 and its derivative is odd, giving unique successive lifts. Thus prescribe one odd u class to hit c.

Put Y=floor(X^(1/3)) and use Y/2<u≤Y. The three factors are pairwise coprime for odd u, and the cubic is strictly increasing there for large X. Write H=Y^(1/3). Small odd prime squares p²≤H² spoil at most

    (Y/(2Q)) · 3 Σ_{odd p} 1/p² + O(H)

candidates by CRT and the union bound. The multiplier is at most 3(π²/8−1)<1. For a larger square divisor write u+j=t p², j=0,±4. Then t≤2Y/H² is odd. For each t the class of p² mod Q is fixed and odd, so at most four classes for p are possible (the square map on odd residues has kernel of size four for k≥3). Even counting composite p, summing O(√(Y/t)/Q+1) gives O(Y/(QH)+Y/H²). All error terms are o(Y/Q) in the stated range. The surviving d are squarefree. For example the 1 and 3 classes mod 128 contain respectively 5542401 from u=177 and 1155 from u=11.

Consequently the same ladder that gives a uniform mean under the cited arithmetic input admits no locally constant two-color rank decoder anywhere in the even-sign sector. Observing more bits is not the same operation as replacing an arithmetic fiber by its density. Compare the archive's [SCC topology versus count](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/metagraph-topology-collapse-and-colored-triangle-flux.md): the obstruction here comes from actual twists, not a random alternating-matrix surrogate.
