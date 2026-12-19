# Changing the speed of a cubic clock changes its sharp zero-overlap law

The [forward/reverse result](https://github.com/eliottcassidy2000/math/blob/6aa992705d7e54a2d0d65e8b53076baf102258d1/research/hardy-chan-pak-tribonacci-forward-reverse-no-three-zeroes.md) allows at most two common times when the second clock has speed −1. At speed +2 the same two-point bound holds, with the **same full-projective histogram**. At speed −2 the sharp bound is instead **four**. At speed +3 it is **three** away from characteristic 3, with an exact histogram below.

The bounds apply on distinct projective times of an orbit, not on padding by repeated returns; the histograms refer to all projective multipliers, not just one short time coset. A separable split cubic also satisfies the bounds provided the trajectory states are units and the trace dual of the first read is a unit. The full-projective histogram statements use a cubic field.

## Split-line proof

Let E be a cubic étale F_p-algebra. Multiplying the first clock state by the trace dual of its first read puts its zeros on Tr(x)=0 without changing the possible second read: the zero overlap is now between Tr(x)=0 and Tr(a x^k)=0 for some nonzero a. For negative k use only units. Over the algebraic closure, the coordinates X,Y,Z are the three embeddings; on the first line X+Y+Z=0. With (A,B,C) the three coordinates of a, the second equation for k=r>0 restricts to
```
A X^r + B Y^r + C(-X-Y)^r = 0.
```
This is a nonzero binary form if r is not a power of p: an intermediate binomial coefficient is nonzero modulo p, forcing C=0 if the form vanishes identically, then A=B=0. Thus there are at most r distinct points. A p-power instead sends the entire line to a line and can preserve all its zeros. For k=−r, clear denominators to get
```
A Y^r Z^r + B X^r Z^r + C X^r Y^r = 0.
```
The three coordinate-zero points on the line separately test A,B,C over the algebraic closure, so the polynomial is nonzero. This gives the bound 2r on units, including the reverse two-point bound at r=1 even in split separable cases. Composing a speed with Frobenius does not affect such bounds, since Frobenius can be absorbed into the second linear read.

At +2 with p odd, the map from the first line by squaring is the complete quadratic Veronese in a different basis: X²,Y²,(X+Y)² span the three binary quadratics. Thus its image is a nonsingular conic. The numbers of lines with 0,1,2 common points are p(p−1)/2, p+1, p(p+1)/2, respectively. Each nonzero projective multiplier represents one second read by trace duality. These are exactly the reflection counts but by a different mechanism.

## Exact +3 incidence histogram

Let p≠3 and E=F_(p³). Write δ=1 when p≡1 mod 3 and δ=0 otherwise. Let N_j count the second reads giving exactly j common points in the full projective comparison. Then
```
N_2 = p+1
N_3 = ((p+1)(p−2)+2pδ)/6
N_1 = (p+1)^2 − 2 N_2 − 3 N_3
N_0 = p²+p+1 − N_1 − N_2 − N_3.
```

A line with two distinct rational preimages has one double root in its pullback binary cubic, since a nonzero cubic over F_p with two distinct rational roots has a rational third root counted with multiplicity. The cubing map is immersive on the parameter line in characteristic other than 3: in the chart X=1 the derivatives of Y³ and (1+Y)³ cannot both vanish, and the other chart handles infinity. Each rational parameter therefore specifies one tangent read, and two different parameters cannot have the same tangent because two double roots do not fit in a cubic. A triple root would force a cube of a linear form in the span of X³,Y³,(X+Y)³; comparing the two mixed coefficients gives precisely the three coordinate-zero points. These are cyclically permuted by Frobenius and none is rational in the field case. Hence N_2=p+1.

Each pair of distinct parameters ordinarily determines one second line through their images. If cubing collapses the pair, it instead gives p+1 lines through one point. Such a collapse uses a nonidentity element of order three in the projective group. When one exists, the [projective difference-set law](https://github.com/eliottcassidy2000/math/blob/6aa992705d7e54a2d0d65e8b53076baf102258d1/research/hardy-chan-pak-tribonacci-forward-reverse-no-three-zeroes.md) gives exactly one unordered collapsed pair; otherwise there are none. Thus Σ binomial(j,2)N_j=binomial(p+1,2)+pδ. The stated formula follows, using ΣjN_j=(p+1)².

## Replay and sharpness

Enumerate the first zero-line points in the companion frame as θ² and θ+tθ² for t in F_p. Enumerate projective multipliers by those same coefficient-normalized vectors and all 1+sθ+tθ². Count constant-coefficient zeros of a x^k, evaluating powers modulo p²+p+1 in the projective group. This reproduces +2 and +3 at p=5,23,31,37,67. Example +3 histograms (n_0,n_1,n_2,n_3): (7,15,6,3) at 5, (169,276,24,84) at 23, (331,465,32,165) at 31. p=3 is a genuine exception: cubing is Frobenius and one read can share all four points.

With x=θ^i at p=23, the constant coefficients of x and x^(-2) both vanish at **i=1,261,300,478** out of its 553 phases; direct recurrence agrees. The upper bound four for reverse double-speed is therefore sharp. For pure signed Gilbreath models, this is a warning that time reversal and decimation cannot be interchanged in an overlap proof. Actual prime gaps are not assumed to follow a cubic recurrence; Chan–Pak attainment is not implied.

## Three distinct archive parallels

- [Tournament path-homology filling audit](https://github.com/eliottcassidy2000/math/blob/cd8730d08a0dac38137640fe57629aeb97a5baf3/05-knowledge/results/beta2_omega3_filling.out): allowing the larger chain space changes the observed boundary image. Likewise, projective incidences are not automatically counts in one short orbit.
- [Burnside GCD core-kernel](https://github.com/eliottcassidy2000/math/blob/fe2d5a1e10e1477c42a925c27dc4434698038f2b/01-canon/theorems/THM-516-burnside-core-kernel-phi-reframe.md): the divisor multiplicities restore information lost by a coarse orbit-size profile. In the cubic histogram, the single order-three collision supplies the analogous missing pair-count term.
- [Polygon completion obstruction](https://github.com/eliottcassidy2000/math/blob/5b0fd2ed22cc2550bb49f450f9812888838ef211/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/POLYGON_COMPLETION_AND_PRIME_COUNTS.md): distance-two chords are not neutral in a directed cycle. Here doubled speed is also a genuinely different observable: the sign on that speed changes the bound from two to four.
