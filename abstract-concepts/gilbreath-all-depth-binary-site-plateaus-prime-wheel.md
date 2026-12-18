# Two-level prime sites give all-depth positive Gilbreath plateaus

**All-depth obstruction to a wheel-only length bound.** For every fold depth d≥1, integer plateau height c≥1, and finite requested length, there is a positive half-gap tape with that constant at depth d for the entire requested length, and its candidate prime sites are admissible for **every** prime wheel. The half-gaps use only three values A−c,A,A+c. All odd wheels up to the number of sites see at most two site residues, by one choice of A. No actual consecutive-prime realization is proved.

This extends the [depth-two sign-changing bypass](https://github.com/eliottcassidy2000/math/blob/9f3e7f3071f512338295e2401ee5ee7ab85709e7/research/gilbreath-positive-depth-plateaus-leading-lucas-wheel.md) beyond one depth, and separates growth of inverse branches from feasibility, after the [sharp finite-depth inverse sieve](https://github.com/eliottcassidy2000/abstract-structures/blob/b5f79b965915cb75339ccc793ad2383b072f765d/abstract-concepts/gilbreath-prime-three-deep-inverse-fold-transfer.md). The carrier is the binary site word, not the raw gap word. The shared invariant is its Pascal (staggered Rule 90) difference.

## A two-fold integer lift of a binary site word

Write D for the absolute-difference operator and Δ for the signed forward difference. Let S be any binary site word and set
```
g_i=A+c(S_(i+1)−S_i),          A>c.
```
Then Dg/c has entries 0,1,2. A 2 can only occur when consecutive signed site differences are +1,−1 or −1,+1. The difference just before or after that pair cannot repeat its neighboring nonzero sign, because a binary site cannot rise or fall twice in succession. Thus a 2 in Dg/c never neighbors a 0. As a result D²g/c is binary. It follows, by reducing the signed difference modulo two and then staying in the binary alphabet, that
```
D^d g / c = Δ^(d+1) S over F₂, as exact integer bits, for every d≥2.
```
This lifts the whole later Pascal shadow, not just its endpoint or period.

For d≥2 choose an inhomogeneous binary recurrence Δ^(d+1)S=1. Such sequences exist with arbitrary d+1 initial bits because the coefficient of the last bit is one. Let P be the smallest power of two at least d+2. Then every solution is P-periodic: Δ^P S=(shift^P−1)S=0 in characteristic two. Every solution has **least** period P, since any smaller least period divides P, hence divides P/2≤d+1, which would give Δ^(d+1)S=0. There are exactly 2^(d+1) marked phase words or 2^(d+1)/P up to cyclic shift. One explicit choice is S_i=binom(i,d+1) mod 2 for nonnegative i, extended periodically. For d=1 use the period-four site word 1100: the signed site differences are 0,−1,0,1, so Dg/c is exactly one. The raw half-gap word also has least period P in the construction: if ΔS has period q, then S_(i+q)−S_i is a constant integer, which must vanish by periodicity.

## Admissibility and its height cost within this family

Take N finite candidate sites, with offsets
```
u_i = 2Ai + 2c(S_i−S_0),            i=0,…,N−1.
```
They are strictly increasing because A>c. Choose A divisible by every odd prime ≤N. Each such prime then sees at most two distinct offsets. Prime 2 sees just zero, and a prime larger than N cannot be covered by N sites. With N=L+d+1 sites one gets L positive height-c entries exactly in row d.

There is a matching *type* of cost obstruction for repeating the same rail: if any odd prime p does not divide A, the sites on a single phase i mod P move in an arithmetic progression of step 2AP invertible modulo p. Once that phase appears p times they cover the whole wheel. Thus admissibility of N sites forces
```
product of odd primes p <= floor((N−1)/P)+1   divides A.
```
So the construction does not produce arbitrary-length runs at a fixed cap on raw gaps. It disproves a rule that would bound such plateau lengths using only the plateau depth and height plus ordinary prime-wheel admissibility, without input-height restrictions.

For any fixed resulting finite tape, a consecutive-prime realization would follow *conditionally* from the prime-tuples conjecture for admissible linear forms: for each unwanted offset between the endpoints use its own auxiliary prime exceeding the span, and prescribe a CRT class of starts making that offset composite. The wanted offsets are not killed by these auxiliary primes. The remaining affine forms are admissible, so the conjecture would make them all prime at arbitrarily large starts. This conditional consequence concerns positive-depth plateaus somewhere in the prime array, not its distinguished prime-2 edge.

## Small check

At d=2, S=0001 gives the signed increments 0,0,1,−1; Dg/c is 0,1,2,1 and the second row is all one. At d=3, S=00001111 gives four unit changes in its first fold, and the third fold is all one. More generally the argument above proves the exact equality from fold two onward even for nonperiodic site words; the dyadic period enters solely to force an all-one row.
