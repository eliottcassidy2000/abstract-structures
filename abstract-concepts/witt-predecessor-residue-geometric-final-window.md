# Predecessor field degrees give an exact geometric Witt alias window

Extend the [two-height activated cycle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/362f56a5b54881db5f80696b9ab5d3d046f26201/research/euler-project11-witt-two-step-residue-barriers.md) from F_(q³), F_(q⁵) to every F_(q^f), F_(q^g) with q a prime power, f≥3, g>f and g≡−1 mod f. For geometric lane weights 1,q,…,H=q^(m−1), the first permanently correct strict cutoff is

    N_* = (q^f + q^g − q) H.

At strict cutoff N_*−1−r, for 0≤r<H, the intersection has exactly r+1 extra dimensions beyond the common-field operator span. The contributing exponents have one specific noncanonical top exponent D=q^(f−1)−1; the other exponents are q-ary addresses.

## One-dimensional cycle

Put a=q^f−1, b=q^g−1, d=q−1, D=q^(f−1)−1, K=D/d. Then a/d=qK+1 and b mod a=D. On each positive gcd class, after contracting the a-steps, the b-edge from index i activates at exponent r0+di+b and goes to i+K modulo qK+1. For i≥K the predecessor is immediately smaller, with activation b+x−D, and the other incident edge activates no earlier. For 0<i<K the forward path reaches i−1 after q edges; every earlier visited index exceeds i. The last edge on that path activates at b+x+(q−1)D, one increment d before the alternate incident edge could start. Thus for x=d+1,…,D the escape increment is U=b+(q−1)D; for x=D+1,…,a it is L=b−D. Zero and x≤d are canonical. A separate ascending-edge union sweep verified 11,228 representative labels for q=2,3,4,5, f=3,4,5 and g=2f−1,3f−1.

## Geometric final window

The [convolution model](https://github.com/eliottcassidy2000/abstract-structures/blob/34312a97e0e8071aa01fd82b4f3f979f44bd8766/abstract-concepts/witt-alias-barrier-convolution.md) assigns a marked vector its weighted size plus the least weighted finite escape cost as its last surviving strict cutoff.

- If only the top coordinate is noncanonical with cost U H, the maximum is (D+U)H+H−1. Since D+U=a+b−d, this is N_*−1. Keeping that top exponent, lowering the other coordinates from their maximal canonical digits costs the integer represented by the missing q-ary digits.
- A top coordinate of cost L H alone reaches at most (a+L)H+H−1. Its deficit from the maximum is (D−d)H≥H. Lowering a top exponent of type U by one likewise costs H.
- If any lower coordinate is noncanonical, its finite escape costs at most U H/q. The whole vector has size at most a qH/(q−1). Its final cutoff is below the maximum by at least H, since (1−1/q)U+D−a q/(q−1)≥b/2+D−2a>1. For the last inequality use q≥2 and g≥2f−1, hence b≥4a+3.

So in the last H cutoffs no other vector contributes, and the missing weights 0 through r each occur exactly once. These terminal vectors have entered before the whole final window, since their escape cost U H exceeds H. Example: F16 versus F128 with geometric weights 1,2,4 stabilizes at 568 and has surpluses 1,2,3,4 counting backward from 567.

## Archive transfers

- [Nine-clock Petersen seam](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/research/paley-nine-petersen-seam-and-vertex-degree-laws.md): distinct local pieces contribute to a marked global statistic; the end-window formula identifies exactly which piece may still be noncanonical.
- [Pentagon joint-port return program](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/05-knowledge/results/ready_return_pentagon_20261103/return_program.py): a finite return computation holds marked port information instead of comparing only the output counts. The alias cycle must likewise keep the activating representative.
- [Excursion-forest tilings](https://github.com/eliottcassidy2000/math/blob/3a3fd3ca2930e521b27a89cb76f868283bd2c0a5/05-knowledge/results/forest_20260926_tilings.md): a boundary choice leaves freely addressable lower data. Here the final window is literally an interval of missing address weights, not an asserted equivalence with a planar tiling.

This is finite operator intersection, not point-retraction equivariance or an integral absolute-shtuka comparison.
