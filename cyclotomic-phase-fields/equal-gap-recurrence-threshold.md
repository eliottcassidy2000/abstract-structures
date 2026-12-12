# Equal-gap digit addresses have a recurrence threshold at three bands

This is the temporal counterpart to the [fixed-depth spacing law](https://github.com/eliottcassidy2000/math/commit/0c612d33e671cc406d7ed50bb44aad7ad88a9e43) and extends the [two-band first-return law](./first-strict-win.md). Fix r≥2 equally sized disjoint residue bands, with any remaining residues called neutral. Starting with zero counts, read independent uniform base-p digits in order. Let τ be the first depth where all r counts are equal and positive. Then:

- r=2 or 3: infinitely many equal-positive returns almost surely.
- r≥4: with positive probability there is never an equal-positive return. Almost surely there are only finitely many.
- At the critical value r=3, Pr(τ>L) ~ 2π(p+1)/(√3(p−1) log L).

For r>2 this is an equal-gap result, not a claim that the corresponding coupled rail minimizes physical cost.

## Proof

Write ρ=1/p. Each digit step retains the previous residue with probability ρ and otherwise refreshes uniformly. Ignore neutral observations and count only band hits. The band labels at successive hits have transition S=ρI+(1−ρ)U_r, where U_r averages uniformly over the r labels. Indeed a hold retains the label, and a refresh that first lands outside the bands eventually reenters at a uniform label. The first observed label is uniform. Subtract count r from each other count to form an additive walk in Z^(r−1). Its possible increments are the r−1 standard basis vectors and the all-minus-one vector. Returning to zero takes a multiple of r band hits. The previous label at a zero return does not affect the law of the next return time, by permutation symmetry across labels. Thus successive return times, counted in band hits, form a possibly defective renewal process.

Let c=(1+ρ)/(1−ρ). The asymptotic covariance is C=c(I+J)/r: the one-step covariance is (I+J)/r and every lag multiplies this matrix by ρ per step. Consequently det C=c^(r−1)r^(2−r). For u_n the return probability after n band hits,

    u_n ~ r / ((2π n)^((r−1)/2) sqrt(det C)),   n divisible by r,
    u_n = 0 otherwise.

For a direct Fourier proof, the tilted matrix S diag(exp(i t·step)) can have a unit-modulus eigenvalue only when all step phases agree, by equality in the triangle inequality and positivity of S. The first r−1 coordinates of t must then all equal 2πj/r modulo 2π. These r points each give the same quadratic expansion of the leading eigenvalue, after removal of its common phase. The Hessian is C by the covariance sum. Fourier inversion gives the displayed leading term with multiplier r on permitted lengths.

The generating functions U(z)=Σu_n z^n and F(z)=E[z^(first return in band hits); return finite] satisfy U=1/(1−F). Thus recurrence is equivalent to divergence of Σu_n, which occurs exactly for r≤3. For r≥4 the probability of no return is 1/U(1)>0 and the number of returns is geometric by the renewal rule. For r=3,

    U(z) ~ (√3/(2πc)) log(1/(1−z)).

The monotone Tauberian theorem for the tail sequence applied to (1−F(z))/(1−z) yields the r=3 waiting-time tail, first in band-hit time. To pass back to digits, successive waiting times between hits have the same conditional marginal for each current band label, by symmetry. They have a fixed finite mean and exponential tail (at each step a refresh into the bands has positive probability). The initial delay also has exponential tail. Chernoff bounds therefore sandwich the raw-digit first-return tail between band-hit tails at constant multiples of L, up to exponential errors; the log-asymptotic is unchanged. No independence between the holding time and the subsequent label at the same hit is required.