# The distant mass of the marked spine has gamma fluctuations

Take the large-total marked-spine limit first. Write its random probability measure as M=Σ P_i δ_{E_i/(cP_i)}, where c=2π², P is PD(0,2), and the E_i are independent rate-one exponentials. This is the [spatially marked mass law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/577c9aa18aa62378486e6af98f4e1703e93ace36/sources/heraclitus-project03-large-total-spatially-marked-pd-law.md). Then, at fixed a>0,
```
u M((au,∞))  ⇒  Gamma(shape 2, rate ca)       (u→∞).
```
The mean tail does not describe a deterministic profile: after rescaling, the standard deviation is of the same order as the mean. There is a joint law as well. For disjoint rescaled radial shells (a,b], with 0<a<b≤∞, the limiting rescaled masses are independent. The shell's Laplace transform at z≥0 is
```
[(1+z/(cb))/(1+z/(ca))]².
```
For b=∞ put 1/b=0. A finite shell has exactly (a/b)² probability of zero mass in the limit. It is a sum of two independent variables, each zero with probability a/b and otherwise Exp(ca).

## Direct factorial proof with a quantitative transform error

Represent PD(0,2) by normalizing the jumps of a Poisson process of intensity 2 y^−1 e^−y dy; its remaining total after insertion has Gamma(2,1) density. Poisson insertion for an ordered list of k jumps and the substitution y_i=p_i T, W=(1−Σp_i)T, with W the background total, give the factorial density of normalized masses:
```
  (1−Σp_i)_+ product_i (2 dp_i/p_i).
```
Indeed the Jacobian T^k cancels the factors T^−k from the inserted intensity, while the background density and the inserted exponentials give (1−Σp_i) T e^−T; its integral in T is one. The usual size-biased weights on this same density give successive independent Beta(1,2) fractions (the insertion proof of the normalized gamma representation in this convention).

For finitely many disjoint intervals I_j=(a_j,b_j] bounded away from zero, set f(w)=E exp(−w Σ z_j 1{E/(cw) in I_j})−1, with E exponential of rate one. It is O(w) near zero and decays exponentially at infinity. The joint Laplace transform of the rescaled bin masses is E∏(1+f(uP_i)). Expand by factorial order, with its usual 1/k! factor. With w_i=up_i the density is as above but with factor (1−Σw_i/u)_+. Set A=∫ |f(w)| (2/w)dw and B=∫ |f(w)|·2 dw, both finite. Replacing the factor by one changes the full transform by at most B exp(A)/u: use |(1−Σw_i/u)_+−1|≤Σw_i/u, separate the k terms, and sum the exponential series. All expansions are absolutely dominated by exp(A).

The limiting Laplace exponent is ∫ f(w)(2/w)dw. Because the intervals are disjoint, each point contributes to at most one bin, so the exponent is the sum of
```
∫_0^∞ (e^(−zw)−1)(e^(−caw)−e^(−cbw)) 2 dw/w.
```
Integrating gives the displayed shell transform. For b=∞ it is (1+z/(ca))^−2. In particular the nested tails are **not** independent; it is the disjoint shell increments that are. Equivalently one can represent the limit by marked Poisson atoms with intensity 2c exp(−cwv) dw dv (size w, scaled position v) on v>0. The total weight is finite above every positive v, not down to v=0.

## Archive links that suggested the distinctions

- [Syracuse Ulam sections](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/01-canon/theorems/THM-4821-syracuse-ulam-finite-section-mod-2k-is-rank-one-plus-nilpotent-index-k-minus-1-jordan-type-binomial-mixing-singular-gap.md): zero nonstationary eigenvalues do not give immediate finite-step mixing; here an explicit mean tail does not give concentration. The displayed Gamma law is a direct test separating the two.
- [Aliquot defects on Ford circles](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/ford_farey_ferrers_harmonic_eleven_20261208.md): a divisor defect can spread into a whole layer, and the harmonic transform distinguishes the layers. Here a joint Laplace transform similarly detects disjoint shells, whereas the total mass sees only their sum.
- [Petersen/Möbius patch pooling](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/research/petersen-mobius-ladder-mixed-cut-budgets.md): pooling costs need not sum even when patches are disjoint. The independent shell law here is instead proved by the vanishing simplex factor error, not inferred from disjoint geometry.

The order of limits is the marked-spine scaling limit, then large conditioned total, then distant-shell magnification. No statement is made about an arithmetic rotation or simultaneous prelimit tail.
