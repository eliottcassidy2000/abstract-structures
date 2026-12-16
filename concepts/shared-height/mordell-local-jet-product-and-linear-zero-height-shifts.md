# Mordell shift: one local jet product records every loss

The [rank-minor loss test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/675e3eb126e1d14fc7f5329c94c431c468d6fee4/sources/mordell-shift-loss-eliminant-and-projective-height.md) uses a matrix of size equal to the degree of the symbolic denominator. There is an alternative that only uses polynomial gcds in residue fields and one product. It keeps both the bad shifts and **their exact lost degrees**, so recomputing minors at a new loss threshold is unnecessary.

## Mark the branch before combining

Write the symbolic expression as G(T,t)/D(t) over Q, with no positive-degree factor of D dividing all T-coefficients of G. Factor D into distinct monic irreducibles p(t) to powers r_p. In K_p=Q[t]/(p), let θ_p be the class of t. For j=1 through r_p, compute
```
H_{p,j}(T) = radical(gcd_{0<=i<j} (∂^i G/∂t^i)(T, θ_p)),
W(T) = product_{p,j} Norm_{K_p/Q}(H_{p,j}(T)).
```
Take every gcd and radical monic. They are all nonzero: the order-zero polynomial is generically nonzero in each residue field. Hasse derivatives give the same test in characteristic zero.

For an algebraic shift λ and a root b of p, exactly one field embedding θ_p→b contributes to the norm at that branch value. Its j-th factor has a *simple* zero at λ precisely when the first j Taylor coefficients of G(λ,t) at b vanish. Thus the order of W at λ equals the entire lost denominator degree:
```
ord_{T=λ} W = sum_b min(ord_b D, ord_b G(λ,t)) = deg gcd(D,G(λ,t)).
```
This remains valid when G(λ,t) vanishes identically. Taking the radical **after** combining would lose the attachment count. By contrast, taking each local radical *before* the norm is necessary: extraneous multiplicity in T does not imply lost t-degree.

For threshold k, simply take the radical of gcd(W,W',…,W^(k−1)). This is the same root set as the cited rank-minor eliminant. It uses no full multiplication matrix; this is a structural alternative, not a claim about coefficient bit-complexity. At a finite branch b of the Mordell norm, let R_b be its ramification charge and u_b its number of eligible unramified sheets. At most u_b distinct shifts can give a positive local loss, each losing at most R_b. Therefore deg W <= Σ_b R_b u_b. At most floor(deg W/k) algebraic shifts cause loss >=k. One may replace this degree bound by the actual degree computed by the local product. The [original Lean proof](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M62953.lean#L121-L140) instead finds one integer outside a finite set of sheet evaluations.

**Nonsplit exact check.** Set D=(t²−2)²(t−1) and G=DT³+(t−1)(T−t)²+(t²−2)²(T−1/3). At each b=±√2, the zeroth jet is proportional to (T−b)², and at λ=b the first jet vanishes too. Both layers contribute once, not twice per layer. At b=1 the one layer gives T−1/3. Hence W=(T²−2)²(T−1/3), the loss-one and loss-two thresholds differ, and no splitting field was needed for the product. This is an algebra control, not asserted to come from a particular curve.

## Linear zero-height choices when the torsion test is bounded

The [binary shift argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa6cf6ea874c4bfe94fe843db79e5b0bc39660f9/sources/mordell-littlewood-offord-zero-height-polynomial-shift.md) and the [torsion split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d99da2c5575688f444e186a60a761d56eb36140f/sources/mordell-torsion-split-monomial-and-binary-shifts.md) bound the general degree, paying height only for the constant term. Here is a deterministic alternative when torsion is bounded. Fix the constant c to handle t=0 and let U count the distinct forbidden evaluations at nonzero branches, summed over those branches. Choose a positive a divisible by the orders of all roots of unity appearing at those branches; if there are none use a=1. Set
```
λ_j(t) = c + t^a + t^(2a) + ... + t^(ja),  for 0<=j<=U.
```
For a non-torsion b, the partial geometric sums in b^a are injective. For torsion b, b^a=1, so the values are c+j. Each forbidden branch/value pair removes at most one index globally. Some λ_j loses no degree away from zero; its degree is at most aU, and nonconstant coefficient heights are all zero. It is enough, more generally, that each order of b^a different from 1 exceed U. In particular if **all branch values are real**, a=2 is enough, including b=−1, so the degree is at most 2U. This is linear without a quadratic binary bank in that case.

The exact loss product also gives a weighted threshold form. Let V be the sum of local loss over all bad evaluations at all nonzero branches (equivalently the degree of W formed without the zero branch). Fix c with zero-branch loss L0<k. In any range on which the evaluation sequences are injective, the sum of nonzero-branch losses over the candidate indices is at most V. Thus one of the first 1+floor(V/(k−L0)) indices is safe for threshold k. One can use the smaller of this bound and the full-avoidance index U when selecting the degree, if the zero branch already meets the threshold.

The [downstream weighted-curve interface](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Edition/P/Arithmetic/N/NumberFieldCurveHeightStatementsPart2.lean#L18-L58) accepts a homogeneous polynomial shift and charges its coefficient-height sum. Provided the chosen degree fits the existing weight, homogenize there and charge only h(c). The algebraic generalization from the earlier constant-shift Lean lemma would still need to be formalized. These results do not change the final height theorem or define an absolute shtuka.
