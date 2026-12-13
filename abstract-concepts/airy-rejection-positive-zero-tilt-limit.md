# The zero-tilt Airy shoulder: sharp mass and a phase register

Use [the Airy–Gaussian shoulder](https://github.com/eliottcassidy2000/math/commit/3ec372cf21df6c4100ae47b08e8c6db64eca94c1) and [the opposite, first-negative-lobe tail](https://github.com/eliottcassidy2000/abstract-structures/commit/6ff2bacc0dcc349b3112cdf3d506f1fb89b4e6fa). On the limiting function $L(A)=e^{-A^3/3}\int_{\mathbb R}e^{Ay}|Ai(y)|\,dy$, consider $A\downarrow0$ (not the finite-word limit).

**Mass.** Put $c=2/\pi^{3/2}$. Then
$$L(A)=c\Gamma(3/4)A^{-3/4}+C_0+O(A^{3/4}),$$
where the ordinary improper integral
$$C_0=\int_0^\infty Ai(y)\,dy+
  \int_0^\infty\bigl(|Ai(-x)|-c x^{-1/4}\bigr)\,dx$$
converges (the second integral conditionally). By [DLMF §9.7](https://dlmf.nist.gov/9.7), at infinity $Ai(-x)=\pi^{-1/2}x^{-1/4}(\sin\phi(x)+O(x^{-3/2}))$, with $\phi(x)=2x^{3/2}/3+\pi/4$. Absolute values change the stated error by no more than its size. The centered periodic factor $|\sin\phi|-2/\pi$ has a bounded periodic primitive in its phase variable. Because $\phi'(x)=\sqrt{x}$, integration by parts gives an $O(X^{-3/4})$ tail for its integral against $x^{-1/4}$ on $[X,\infty)$. The error $O(x^{-7/4})$ has an equally small tail. Thus the centered remainder has tail primitive $O(X^{-3/4})$; Laplace integration by parts changes its total by $O(A^{3/4})$. The subtracted nonoscillating term integrates exactly to $c\Gamma(3/4)A^{-3/4}$; the positive-$y$ part changes by $O(A)$ by its exponential Airy decay.

**Weak location law versus total variation.** Normalize the absolute mass to a probability and keep $s=-Ay$ and $\theta=\phi(-y)\bmod 2\pi$ for $y<0$ (the remaining case has vanishing probability). Then $(s,\theta)$ converges weakly to independent $\mathrm{Gamma}(3/4,1)$ and phase density $|\sin\theta|/4$. Nevertheless the *marginal* law of $s$ stays a positive distance from its smooth Gamma limit in total variation. The exact limiting distance is
$$
\cos\theta_0-1+2\theta_0/\pi,qquad \theta_0=\arcsin(2/\pi).
$$
To see both claims, the density of $s$ differs in $L^1$ by $o(1)$ from the Gamma density times $(\pi/2)|\sin\phi(s/A)|$. Indeed the Airy approximation error has uniformly bounded unscaled integral on $x\ge1$, and deleting the range $0<x<1$ has vanishing scaled mass. On any fixed compact $s$ interval away from zero the phase derivative diverges uniformly like $A^{-3/2}$, so each nonconstant Fourier mode averages to zero by integration by parts; approximate continuous periodic tests by trigonometric polynomials and truncate the Gamma tails. For total variation apply that same averaging to $| (\pi/2)|\sin\theta|-1|$ and divide by two; integrating around the crossing angle $\theta_0$ gives the formula. This phase register distinguishes the dispersed small-$A$ mass from large-$A$ localization at a single Airy zero. No interchange with the many-tile limit is used.
