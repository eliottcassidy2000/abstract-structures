# Infer the first macroscopic time from its preceding microscopic load

In [Hardy's stopped microscopic process](https://github.com/eliottcassidy2000/abstract-structures/blob/186fd382229dfb2eb305597a9dd13b7d20cf9d78/research/hardy-project03-microscopic-load-before-first-macroscopic-jump.md), T∼Exp(λ) is the independent first macroscopic time, λ=2π², and W=S_T for the stable subordinator with Laplace exponent √s and Lévy density dz/(2√π z^(3/2)). The arrow of conditioning can be reversed exactly.

For w>0 let erfc denote the complementary Gaussian error function. Then
```
Pr(W>w) = exp(λ²w) erfc(λ√w),
f_(T|W=w)(t) ∝ t exp[−λt−t²/(4w)]   (t>0).
```
In particular, as w↓0, T/√w conditional on W=w tends to the density z e^(−z²/4)/2 on z>0. As w↑∞, T conditional on W=w tends to Gamma(2, rate λ), not the unconditional Exp(λ). Convergence in both assertions is in total variation by dominated convergence of the normalized densities.

For an exceedance W>u as u→∞ there is a stronger joint statement. Let J be the largest microscopic jump before T and V its arrival time. Then
```
(T, W/u, J/W, V/T) | {W>u}
 ⇒ (Gamma(2,λ), Pareto(1/2), 1, Uniform(0,1)),
```
with the three random coordinates on the right independent. Pareto(1/2) here has survival y^(-1/2) for y≥1. The parameter for the winning macroscopic piece stays independent, as in the original split. In this *secondary* large-load limit the microscopic load is carried by one exceptional microscopic jump, while the waiting time is length-biased.

## Proof

At fixed T=t the stable density is t exp(−t²/(4w))/(2√π w^(3/2)); its Laplace transform is e^(−t√s), obtained by the Gaussian integral. Its survival at w is erf(t/(2√w)). Multiplying the density by λe^(−λt) gives the conditional density above. Integrating the survival against the exponential law, then completing the square, gives exp(λ²w)erfc(λ√w).

At fixed t, the chance of J>u is 1−exp(−t/√(πu)), which is asymptotic to the same leading term t/√(πu) as Pr(W>u|t). Both are bounded by that term. After integration over T, the event {J>u} is therefore asymptotically equivalent to {W>u} in conditional probability. Given T=t and one jump larger than u, its size divided by u is exactly Pareto(1/2), and its arrival fraction V/T is uniform and independent of the size. A second jump above u has conditional probability tending to zero for fixed t; after integration the probability of two or more is at most E[T²]/(2πu), negligible relative to the exceedance. The jumps below u are independent of that large-jump information, and their expected total given t equals t√(u/π). Markov's inequality, then the exponential second moment and the small exceedance normalization, give (W−J)/u→0 in conditional probability. Finally the conditional density of T under {J>u} is proportional to λe^(−λt)(1−e^(−t/√(πu))); dominated convergence identifies the length-biased gamma law and preserves its independence from arrival fraction and Pareto size.

This takes the marked microscopic limit first and then studies the large or small values of W inside that model. It is not an exchange of the original spine threshold with a second moving cutoff or a finite-bank estimate.
