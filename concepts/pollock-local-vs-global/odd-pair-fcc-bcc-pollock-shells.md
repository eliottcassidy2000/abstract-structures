# Odd pair sums turn Pollock into two different lattice-shell problems

**Scope.** Unconditional representation families for seven positive octahedral numbers and an exact obstruction for a restricted five-tetrahedral construction. Neither is a proof of the full Pollock conjecture.

Write O(x)=(2x³+x)/3 and F(x)=(x³−x)/6 (so positive tetrahedral numbers have centered index x≥2). Let a be odd and let u be an odd displacement. In a pair of indices ((a+u)/2,(a−u)/2) the cubic part in u cancels. In terms of t=(u²−1)/8 = T_{(|u|−1)/2}, direct expansion gives

    O((a+u)/2)+O((a−u)/2) = (a³+5a)/6 + 4a t,
    F((a+u)/2)+F((a−u)/2) = (a³−a)/24 + a t.

The old [solid parity atlas](https://github.com/eliottcassidy2000/math/blob/df984656bd4151e4952c9199d5ea9164b584806d/research/riemann-cubic-parity-petersen-odd-even-metagraph.md) uses the FCC even-sum plane and the dual BCC half-integral class. Here they appear as literal carriers of the displacements, not as rotations of the Voronoi polyhedra.

## Seven octahedrals: a filled band on the nontrivial BCC sheet

For odd a≥3 and any singleton z≥1, define B=(a³+5a)/2. Every integer

    B + O(z) + 4a h,   0 ≤ h < (a²−1)/8,

is a sum of seven positive octahedral numbers: three pairs and the singleton. Indeed, 8h+3 is a sum of three squares by Gauss–Legendre, and every coordinate is odd (the only square residue pattern summing to 3 mod 8). Thus the displacement vector is on the all-odd sheet of 2Z³+Z(1,1,1), the integer scale of BCC. If any |u|≥a, then 8h+3≥a²+2, contrary to the bound. All paired indices are therefore at least one. This is an exact positivity argument, not just a local density.

At a=3^k, k≥1, choose z=3j for 1≤j≤a/3. The singleton tags are distinct modulo a because O(3j)=j+18j³, whose difference at j,j' is (j−j') times a unit modulo 3. Consequently this gives exactly (a³−a)/24 distinct **certified targets** at this rung, all at most 5(a³−a)/3. Other representations may exist. The union of these explicit certificates alone has lower asymptotic density at least 1/1080: choose the greatest power a of 3 with 5a³/3≤X, so X<45a³, and count just this rung.

The first absent h for a *fixed* pair-sum a and fixed singleton is the first missing sum of three triangular numbers with indices at most m=(a−3)/2. Here are exact finite replays; other choices of pair sums or singleton are not excluded.

| a | proven band length | first missing h | distinct h in whole bounded shell |
|---:|---:|---:|---:|
| 3 | 1 | 1 | 1 |
| 9 | 10 | 11 | 15 |
| 27 | 91 | 137 | 180 |
| 81 | 820 | 1118 | 1884 |
| 243 | 7381 | 14039 | 18698 |
| 729 | 66430 | 137750 | 179398 |

Replay (Python 3, standard library only):

```python
from itertools import combinations_with_replacement
for k in range(1, 7):
    a = 3**k
    m = (a-3)//2
    ts = [i*(i+1)//2 for i in range(m+1)]
    seen = bytearray(3*ts[-1]+2)
    for i,j,l in combinations_with_replacement(ts,3):
        seen[i+j+l] = 1
    print(a, (a*a-1)//8, seen.index(0), sum(seen))
```

## Five tetrahedrals: the FCC plane retains an odd-prime veto

For fixed odd a≥5 and singleton w≥2 the two-pair target is (a³−a)/12 + F(w) + a h. Its displacements (u,v,0) are on the FCC even-sum sheet, with u,v odd and |u|,|v|≤a−4. The orthogonal-axis conversion with scale factor gives

    ((u+v)/2)² + ((u−v)/2)² = 4h+1.

Conversely any representation of 4h+1 as two squares has opposite parity coordinates, so the inverse gives odd u,v. Thus if 0≤h<((a−2)²−1)/8, positivity is automatic as in the BCC case, and the exact condition is: each prime p≡3 mod 4 has even exponent in 4h+1. Outside the band this remains necessary, but one must also check the box. In particular h≡5 or 8 mod 9 fails for the named pair geometry even without the bounds because v₃(4h+1)=1. This does not exclude an unrestricted five-term representation. The earlier [short common centers at odd moduli](https://github.com/eliottcassidy2000/math/blob/df984656bd4151e4952c9199d5ea9164b584806d/05-knowledge/results/pollock_short_fixed_centers_all_odd_moduli_20261210.md) solve a different stage: they choose the singleton to make a circle target a unit modulo a specified odd modulus, not to control every prime of the actual integer.

## Three archived transfers

- [Berggren depth and the positivity bracket](https://github.com/eliottcassidy2000/math/blob/df984656bd4151e4952c9199d5ea9164b584806d/05-knowledge/results/pythagorean_ternary_depth_limit_20261019/README.md): separate the norm equation from positive admissibility. Here positivity is a cubical radius cut; the explicit band is independent of which norm witness is returned.
- [Henriksson square-25 edge clock](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/research/henriksson-square-sum-25-edge-clock-odd-square-bracket-ports.md): use its physical 3–4–5 port as the rational planar rotation (u,v) ↦ ((3u−4v)/5,(4u+3v)/5). This preserves the norm, but preserves integer sites only on the congruence 3u−4v≡0 mod 5. When integral it preserves the marked odd-odd parity; it can still exit the positive box. It cannot repair an inert-prime veto on the norm itself.
- [Petersen signed seam and arithmetic quotient](https://github.com/eliottcassidy2000/math/blob/393e3f4f4121556059e74e408ced9e92c11b9eb7/05-knowledge/results/erdos50_star_moore_platonic_20261207/MOORE-PLATONIC.md): the two-pentagon quotient separates a real spectral fit from an integral marked lift. Likewise an FCC real circle does not promise any lattice points, even before the positivity check; the BCC shell removes the arithmetic veto in its norm class but not the outer box bound.

Compare [Brady, *Sums of seven octahedral numbers*](https://arxiv.org/abs/1509.04316): the symmetric-pair reduction is classical in this problem. Brady varies the three centers and proves a full effective large-target theorem using a weighted ternary form. The contribution here is the exact equal-odd-pair parity comparison and explicit positive bands, not an improvement to Brady's threshold. The next test is to vary the singleton and two pair sums jointly in the five-term problem, while tracking the actual binary norm and the two positivity bounds rather than just their residue shadows.
