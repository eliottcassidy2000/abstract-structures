# Critical congruence cost for the short-vector complement

The [conditional basis-height law](https://github.com/eliottcassidy2000/math/blob/421d6204822b6812513e717e7539ad3f68176b5c/research/cyclic-lattice-primorial-cusp-conditional-basis-height-law.md) shows that a complement congruence of period h is negligible when hR²/N→0. At the critical scale hR²/N→η>0 a fresh independent residue phase gives a different law.

Sample the primorial cusp lattice as in the marked law, with shortest v of length r<=R. Choose any reference complement w with det(v,w)=N. Constrain the second column to w+k v with k uniform-class prescribed modulo h, independently of the lattice. The first column is v, oriented consistently; this is a constrained complement problem, not arbitrary basis minimization. Let B be the smallest Euclidean maximum column norm under this constraint. Then
```
B R/N -> sqrt(X^(-2)+η² X² U²),
Pr(X<=x)=x² (0<=x<=1),   U uniform on [0,1/2],
```
with X and U independent; they are also independently coupled to the limiting angular and ambient-multiplier marks in the earlier cusp law.

Indeed the real optimal complement is orthogonal to v and has length N/r. On the chosen residue class, the nearest argument k differs from the real optimum by h times the distance of a phase to an integer. Conditional on each lattice the phase is a translated uniform h-point grid modulo one, converging uniformly in the translation to a Haar circle phase since h→∞. Thus its distance is asymptotically uniform on [0,1/2] independently of the lattice marks. Pythagoras gives the displayed law, since r/(N/r)<=R²/N→0 so the first column does not control the maximum.

## An exact tail beyond the transition

Put a=η/2. For t>sqrt(1+a²), conditional on U the inequality for exceeding height t is
```
1/two + η² U²·two > t²,  where two=X² is uniform on [0,1].
```
The high-radius branch cannot reach the stated t: the quadratic threshold has value at most 1+a² at two=1. Thus the survival probability is exactly the average of the smaller positive root, read continuously when U=0:
```
Pr(limit>t)= 2 ∫_0^(1/2) 2/[t²+sqrt(t^4−4η²u²)] du
          = t^(-2) + (η²/12)t^(-6) + O_η(t^(-10)).
```
The leading heavy tail is unchanged. The critical congruence first appears in the t^(-6) term, even while it changes the body of the law. For moments of order below two, the same bounded-error and reciprocal-radius tail argument as in the unconstrained basis law gives convergence. A deterministic residue chosen from the lattice is not covered by the phase assertion.

This is local image-lattice geometry and a random complementary congruence. It does not construct marked arithmetic bases across primes.
