# The sharp flag budget for affine point counts under torus transport

**Proved:** exact worst-case query budget under the named prefix-profile oracle below; exact affine point counts and zeta functions for the linear-prefix family. The oracle lower bound is not a lower bound for algorithms given the polynomial coefficients.

## Setup and source

Abdón, Oliveira, Capaverde, Pérez and Privitelli, [arXiv:2612.27711v1](https://arxiv.org/html/2612.27711v1#S5), compare triangular polynomials and diagonal/Markoff–Hurwitz polynomials by total star-equivalence. Their equation (8) weights proper prefix torus counts by powers of q. Here a flag may be chosen in any coordinate order, but the information disclosed is only the named prefix counts. The question is how many such flags determine the affine diagonal count.

For G(y)=a+Σ a_i y_i^{e_i} over F_q, with coefficients and a nonzero, let U_S count solutions with exact support S. For a permutation π, set y_{π(j)}=x_1⋯x_j. On the full torus this is a unimodular monomial map, and the same holds on each prefix torus. Thus one triangular flag returns exactly the U_S for the chain of prefix supports. This construction uses the paper’s b=0 subfamily. An arbitrary mixed product need not retain the required positive exponents under the same change.

## Sharp worst-case budget

In this model n≥1 and the exact worst-case number of flags needed to recover Σ_S U_S is binomial(n,floor(n/2)), even if flags can be selected adaptively. Inputs can be restricted to one sufficiently large prime field F_p, fixed constant a=-1, and all exponents e_i=p-1 (for that field). The coefficients are hidden from the oracle reader.

*Upper bound.* The Boolean lattice has a symmetric-chain decomposition. Inductively, from a chain A_k ⊂ … ⊂ A_{n-k} on n elements and a new element z, form the chains (A_k,…,A_{n-k},A_{n-k}∪{z}) and (A_k∪{z},…,A_{n-k-1}∪{z}), omitting an empty chain. Each symmetric chain meets the middle rank once; extend each to a full flag. Read each support count once and sum. The empty support has no root.

*Lower bound.* Run the algorithm on an all-zero profile, realized by a_i=-1 if p>n+1. For any missed nonempty middle-rank support T (use rank ceil(n/2)), write k=|T|, take a_i=1/k on T and a_i=n+1 off T. Since every nonzero power y_i^{p-1} equals 1, a support S solves precisely when |S∩T|+k(n+1)|S∖T|≡k mod p. At p>n+n²(n+1), the nonnegative left side cannot wrap and equality forces S=T. This profile has U_T=(p-1)^k and every other U_S zero. It matches every reply along the all-zero branch until T appears. One flag can see at most one middle support, proving the lower bound and covering adaptive exact algorithms.

## An affine gap that persists over every extension field

Take all e_i=1. Any ordering has the same profile and triangular point count, since the argument allows arbitrary nonzero coefficients. Let N_n(Q) be the affine count of a+ x_1(a_1+a_2 x_2+⋯+a_n x_2⋯x_n) over F_Q. For each trailing tuple the equation determines one x_1 when the bracket is nonzero and none when it is zero. Hence N_n=Q^{n-1}-N_{n-1}, N_0=0, so N_n=(Q^n-(-1)^n)/(Q+1). The diagonal affine count is Q^{n-1}, so the discrepancy is N_{n-1}(Q), of order Q^{n-2} for fixed n≥2. In particular the q^{n-2} scale in Proposition 5.10 cannot be improved in general, even when torus transport is integral and works over every extension. The triangular affine zeta function is ∏_{j=0}^{n-1}(1-q^j t)^{-(-1)^{n-1-j}}. The torus zeta functions coincide, but the affine ones already differ for n≥2.

## Replay

Checked all 16,369 nonempty support occurrences in the decompositions across n=1,…,13 and all 1,396,054 ordered pairs (nonempty T, arbitrary S) at p=2003 for n≤10. These finite checks are supplementary to the proofs.

## Three archive transfers

- [Tournament deletion and links](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): fix the deleted support before aggregating. Only this methodological idea is used, not that note’s claims about path homology.
- [Farey–mediant runner interface](https://github.com/eliottcassidy2000/math/blob/ef0827051f330b7bf082adab4c10aa9cf47644a9/05-knowledge/hypotheses/HYP-2930-lrc14-farey-mediant-tournament-interface.md): turn a threshold question into a discrete excess and build a witness with a strict gap. Here the no-wrap excess isolates exactly one support.
- [Marked recursion and Sturm contacts](https://github.com/eliottcassidy2000/math/blob/7a2b8a743a1e05c4b9256f712ed409bddc8475c5/05-knowledge/results/recursive_interfaces_20261016b.md): marked composition requires the boundary state, not just a scalar count. The Boolean chain recursion preserves that state explicitly.

Next: in the weaker oracle returning only the weighted affine sum for each flag (not its named prefix counts), what is the smallest flag bank that recovers the full affine diagonal count?
