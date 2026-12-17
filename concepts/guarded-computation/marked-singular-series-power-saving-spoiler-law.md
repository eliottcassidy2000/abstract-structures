# Marked singular-series insertion with a power-saving remainder

**Unconditional local-factor mean; conditional consecutive-prime statistics.** Fix k and let H be an admissible set of k offsets in [0,D]. If I is any integer interval in [0,D], then, uniformly in H and I, for every ε>0,
$$
\sum_{u\in I\setminus H}\frac{\mathfrak S(H\cup\{u\})}{\mathfrak S(H)}
= |I|+O_{k,\epsilon}(D^\epsilon).
$$
Thus insertion averaging works even in a designated subinterval of length at least a fixed positive power of D. An inadmissible input is handled by multiplying the identity by S(H), which makes both the main term and all extensions zero. This is a fixed-k quantitative version of [Pintz's marked one-insertion mean](https://arxiv.org/abs/1004.1084), using a collision-divisor expansion instead of a growing primorial. No claim of priority is made.

## Proof

For each prime p write ν_p=|H mod p|. Its local ratio has value p/(p−1) if u collides with a residue of H, and A_p=(p/(p−1))(1−1/(p−ν_p)) otherwise. The average over all residues is one. Retain the primes p≤k+1 in a fixed modulus Q. Their product W(u) is nonnegative, bounded in terms of k, and has mean one mod Q by CRT.

For p>k+1, A_p>0 and A_p=1+O_k(p^−2). The full ratio is
$$
W(u)\left(\prod_{p>k+1} A_p\right)
\sum_{\substack{d\mid \Delta(u)\\d\ {\rm squarefree}\\(d,Q)=1}} c(d),
\quad
\Delta(u)=\prod_{a\in H}(u-a),\qquad
c(p)=\frac{1}{p-\nu_p-1},
$$
with c multiplicative. For every ε>0, c(d) is O_{k,ε}(d^(−1+ε)), since p c(p) is bounded. In what follows use ε made smaller by an arbitrary fixed factor as needed. For u outside H, 0<|Δ(u)|≤D^k. The contribution from d>D is O_{k,ε}(D^(−1+ε)) per u: bound each c(d) by O(D^(−1+ε/2)) and use the elementary divisor bound τ(|Δ|)≪_{k,ε}D^(ε/2). Summing over I gives O(D^ε).

For d≤D, let ρ(d)=∏_{p|d}ν_p, the number of collision residues mod d. CRT and W's mean give
$$
\sum_{\substack{u\in I\setminus H\\d\mid\Delta(u)}} W(u)
=\frac{|I|\rho(d)}{d}+O_k(1+\rho(d)).
$$
Indeed each collision class combines with every residue mod Q, with O(1) interval error per resulting class; removing the k excluded points costs only O_k(1). Since ρ(d)≤k^ω(d), multiplying the error by c(d) and summing d≤D costs O_{k,ε}(D^ε). Extending the expected series back to all d costs likewise: the tail of ∑ c(d)ρ(d)/d beyond D is O_{k,ε}(D^(−1+ε)). Finally at every p>k+1, A_p(1+c(p)ν_p/p)=1. This cancels the entire baseline product and proves the coefficient of |I| is exactly one.

## Application to actual consecutive-prime palettes at logarithmic span

Let [X,2X] be the base interval. Fix the number of original marks k, which include both ends of [0,D]; allow the marks to depend on X. Suppose D∼λ log X for fixed λ>0. Assume the Hardy–Littlewood prime-tuple asymptotic uniformly for each fixed order and all shifts up to D. Then among translates where the original marks are all prime, the number J of unmarked interior primes converges in distribution to Poisson(λ). In particular the proportion of truly consecutive translates tends to exp(−λ), not one.

Indeed, after dividing by the marked tuple count, the rth falling factorial moment of J is asymptotic to (D/log X)^r: average the singular-series ratio r times, keep the added offsets marked at every step, and use the uniform tuple asymptotic. Terms that become inadmissible have weight zero and cannot occur in the base interval for large X. The local-factor error is O_{k,r,ε}(D^{r−1+ε}) in the ordered r-fold insertion sum, by induction. The classical factorial-moment argument yields the law; for J=0 alone the alternating Bonferroni bounds tend to exp(−λ). The identical argument with disjoint designated subintervals of positive relative lengths gives independent Poisson limits for their counts, using mixed factorial moments. This is a marked conditional analogue of [Gallagher's unmarked result](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/DCE557AC8750333E68426FCEEC11858C/S0025579300016442a.pdf/on_the_distribution_of_primes_in_short_intervals.pdf). It complements the [unconditional spoiler upper bounds](https://github.com/eliottcassidy2000/abstract-structures/blob/8836f8c3fde0d8e0b253fc88688c4156d6955238/concepts/guarded-computation/prime-tuple-spoiler-bonferroni-lemma.md): it does not prove any of the uniform prime-tuple estimates, cover growing k, count twins asymptotically, or settle the Gilbreath wall.

## Archive tests

* [Septimal toothpick stalk](https://github.com/eliottcassidy2000/math/blob/6e133aa3ed41b6edc8388172b0a366226716472f/01-canon/theorems/THM-2372-hard-septimal-signed-stalk-and-toothpick-divisibility.md): the signed moment vanishing does not force a physical landing; likewise exact normalization of the sieve factors is not actual prime cancellation.
* [Pollock minor-arc mass](https://github.com/eliottcassidy2000/math/blob/817a0603dfb39b41ccb22a561ef4bfed5b8cfc6e/05-knowledge/results/pollock_five_uniform_cutoff_minor_mass_center_limits_20261209.md): the signed fifth coefficient can be much smaller than its absolute-mass bound. Similarly, the prime-tuple input cannot be replaced by taking absolute values of the residual signed arithmetic.
* [Marked Bott/Chan–Pak transport](https://github.com/eliottcassidy2000/math/blob/a68f25dff7103f848ff121a44df93837336339bc/05-knowledge/results/chanpak_bott_cayley_periods_20261115/BOTT.md): forgetting the marked corner merges affine returns with equal slopes and different translations. Here the original prime marks must remain fixed during every insertion, even though the leading local mean happens to equal the unmarked one.
