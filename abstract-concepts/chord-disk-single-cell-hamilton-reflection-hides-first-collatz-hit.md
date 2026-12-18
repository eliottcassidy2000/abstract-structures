# One extra chord cell gives a closed Hamilton spectrum, but its reflection hides first Collatz descent

Start from the [gap-polynomial decoder](https://github.com/eliottcassidy2000/math/blob/7e14fd194a6094604b4050266f1a2af0c132d4d9/research/fermat-chorded-young-staircase-gauss-hamilton-decoder-and-circular-collatz-wedge.md) and the [paired endpoint law](https://github.com/eliottcassidy2000/math/blob/2c227613f133f04efac50f2e4a1fdc24237d60fe/research/chord-disk-hamilton-endpoint-product-law.md). Put n=R−1≥2. The strict chord–disk Ferrers boards with exactly one extra cell above the chord staircase are precisely

    w_a = B (AB)^a AABB (AB)^b A,     a+b=n−2, a,b≥0.

Indeed an added cell must be on i+j=R+1. The two possible endpoint cells with coordinate 1 are outside the disk, while all other cells are inside: on 2≤i≤R−1 the convex function i²+(R+1−i)² has maximum 4+(R−1)²≤R². Cell i=a+2 is the adjacent BA-to-AB swap in (AB)^n. Each board thus has the same area R(R−1)/2+1. This is also the exact cyclic triangle count of its one-hub tournament: every directed triangle consists of the hub, an A and a later B.

## Closed spectrum, with only reflection ties

The extra cell moves one A left and one B right. Relative to the staircase, each A before the swap has its gap to the moved B increased by one, and each B after the swap has its gap from the moved A increased by one. All other old weights stay fixed, and the swapped pair contributes a new weight 1. For the gap polynomial P and q=2^t, write S_k(q²)=1+q²+...+q^(2k). The exact difference is

    ΔP(q) = 1 + (q−1)[S_a(q²)+S_b(q²)];
    Δβ = −1,    β=P(0);
    ΔH_t = −1 + (q−1)² ΔP(q).

Here H_t counts directed Hamilton paths after replacing each chain vertex by t identical consecutive letters, leaving the hub single. For t=1 this simplifies to ΔH_1=(4^(a+1)+4^(b+1)−2)/3. For every t≥1 the sum q^(2a+2)+q^(2b+2) is strictly decreasing as the smaller index approaches the midpoint, so there are floor(n/2) distinct outputs. The only ties are a↔b. In particular any fixed number of endpoint letters can agree while H differs: compare a=k and a=k+1 with n≥2k+5. Both have at least k blocks AB at each end.

## The tie hides a marked dynamical fact

Use only the Dyck interior, with A(x)=(3x+1)/2 and B(x)=x/2 on their respective parity classes. The staircase (AB)^n has slope s=(3/4)^n and constant 1−s. Swapping BA to AB lowers the constant by 1/4 at that pair. Its remaining suffix is B(AB)^b, so the full constant is

    1−s − (3/4)^b/8.

The reflected pair a=0 versus b=0 (n≥3) has identical H_t for ALL clone depths, not just the same area. But at a=0 the interior starts AABB and the first strict drop is at step 4: the first three affine slopes exceed 1, and the fourth map is below x for any actual seed x>1. At b=0 the interior starts AB and the first strict drop is at step 2 for every realizing seed x>1. Finite parity-word lifting supplies both infinite residue classes separately. These are marked windows of two different starts, not a claim of two parity words on one orbit.

At R=6 the four boards have Hamilton counts 545,485,485,545 and area 16. The two extreme words have positive representatives 115 and 385 mod 1024. The first is still above 115 at 130 on step 3 and falls to 65 on step 4. The second reaches 289 from 385 on step 2. Computed P and the Collatz constants directly for all one-cell boards through R=19 as a check. This is an exact common-radius obstruction to reading a *first* wedge crossing from even the whole cloned Hamilton spectrum. It does not settle Gauss discrepancy, the Chan–Pak spectrum on all tournaments, or Collatz.