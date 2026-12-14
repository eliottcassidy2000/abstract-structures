# Wild Tate unit precision: what a partial root label actually buys

## Input and observer

Combine the [all-tame square-class classification](https://github.com/eliottcassidy2000/math/blob/f62c551c128bcfbc70692235769b10541d7b0b8a/research/tate_unlabeled_symplectic_tame_rails_exact_square_class.md), the [finite mobile-line / partial-root lemma](https://github.com/eliottcassidy2000/math/blob/50f51e0aced6ee54adfffec6b7e2a71001d2080c/research/tate_finite_paired_torsion_unmarked_line_and_partial_root.md), and [Tate uniformization](https://people.math.harvard.edu/~ctm/home/text/others/tate/tate-unif/tate-unif.pdf). This extends the [unmarked odd-prime digit calculation](https://github.com/eliottcassidy2000/math/commit/df64b813315251610721f8329d6ec0700780f055) to partial labels and the dyadic wild rail. It measures full geometric torsion with its Galois action and a pairing into a fixed target, not point counts.

Let q=p^m u over Q_p with m>0 and write v=v_p(m). Fix wild level p^r, r>v, and optionally label one specified primitive point of order p^j, 0<=j<=r (zero means none). The full tame data are also supplied. Write u=omega(1+p)^c at odd p, with omega Teichmüller; at p=2 use u=sign * 5^c, where sign is the unique choice in {+1,-1} putting sign*u in 1+4Z_2. Set b=v_p(c), with b=infinity at zero.

**Exact output:** the observer determines m and omega (the sign instead at 2), and determines c precisely modulo p^D, where
```
D = min(r, b + h)
h = min(r, max(r-v, j))            at odd p
h = min(r, max(r-v, 3, j+1))       at p=2.
```
Every alternative exponent in this residue class is realized. The formula does not require that the entire cyclotomic line be named or preserved as a subobject. In particular the full unmarked tame and wild towers with fixed pairing targets determine q itself, also at 2.

## Proof

The finite mobile-line lemma describes the orbit of the full Kummer class by multiplication by s^2, for a unit s modulo p^r with s=1 modulo p^j. The quotient Q_p^*/(Q_p^*)^(p^r) has valuation and pro-p unit exponent coordinates modulo p^r; at 2 there is also the sign, fixed by every odd scalar. At odd p the Teichmüller component is killed in this quotient but read from the tame rails. Equality of finite wild orbits preserves min(v,r). Since r>v, the tame relation m'/m=p^(2k) then forces k=0. Fixing m in the wild quotient requires s^2=1 modulo p^(r-v).

At odd p, squares of the units congruent to 1 modulo p^j give the whole same subgroup if j>=1. For j=0, the valuation test already requires the scalar to be 1 modulo p, and every such scalar is a square. At 2, all unit squares are 1 mod 8; requiring s=1 mod 2^j gives squares 1 mod 2^(j+1) for j>=2. Intersecting these with the valuation condition leaves exactly the scalars 1 modulo p^h. Their orbit on c is precisely c+p^(h+b)Z_p reduced modulo p^r: if b is finite, divide each desired difference by p^b and then by the unit c/p^b. If c=0, the residue is zero. This proves necessity and sharpness.

## First dyadic falsifier and label cost

At wild level 32 take q=2^2*5 and q'=2^2*5^17. The tame data agree; the square scalar 17 modulo 32 fixes thickness and sends one exponent to the other. Labeling a root of order 8 still permits this (9^2=17 mod 32, 9=1 mod 8). Labeling a root of order 16 forbids it. Generally if r>v and r>b, getting all r digits without a root label is equivalent to b+max(r-v,3)>=r at 2 or b>=v at odd p. When the unmarked condition fails, the least root-order exponent for full recovery is r-b-1 at 2 or r-b at odd p. The cases r<=b are already fully read. The underlying finite scalar formula was checked by enumerating 267,612 tuples (p,r,j,m,c) for p=2,3,5 and p^r<=128, excluding the separate odd unmarked saturated branch where r<=v. This is a local reconstruction statement, not an external height bound.

## Separate Erdős–Straus application: square subgroup as a useful intermediate observer

In the [divisor-residue Cayley row](https://github.com/eliottcassidy2000/math/blob/6284b3363e86c28df8ebc5855b882a4ea58146a1/research/erdos_straus_divisor_residue_cayley_graph_20261213.md), suppose a=4x-p=2s+1 with both a and s odd primes. A sufficient factor criterion for the row is: at least (s-1)/2 prime-factor copies of x are nonidentity squares mod a, and some other copy is a nonsquare. The square copies contribute three distinct options each to D/D, namely 1 and the factor and its inverse. In the square subgroup of prime order s, [Cauchy–Davenport](https://doi.org/10.1112/jlms/s1-10.37.30) makes their product set the entire subgroup. Multiplying by the one nonsquare covers the other coset. The copies are separately allocated to numerator, denominator, or neither, so this actually lies in D/D rather than merely in the subgroup it generates. Thus -1 is reached and the exact row test succeeds. For p=73, x=20, a=7, it gives 4/73=1/20+1/219+1/4380. This is a sufficient restricted factor certificate, not a uniform existence theorem for p.
