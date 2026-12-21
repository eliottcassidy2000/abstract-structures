# Ternary Jordan flags: nonuniform lifting and exact limiting density

For the regular Jordan packet in dimension four, the first three depths do not reveal the branching variation. At depth four, split depth-three polynomials have either **27 or 63** split children out of 81. In the inverse limit, the fraction of packets over any fixed depth-one packet admitting a full free flag is **3379/457252224**. Neither number asserts that an ordinary automorphism group writes a register.

## Finite calculation and proof

Use the cyclic-companion uniformity and split-polynomial criterion of the [free-flag obstruction](https://github.com/eliottcassidy2000/math/blob/5763aedb2933729c35ba1b603b2e5c0987c00437/research/weil-jordan-packet-free-flag-lift-obstruction.md). All lifts of a chosen clock give uniform monic coefficient lifts, and all packets contribute the same number of clocks above the chosen clock. In particular the polynomial fractions are also packet fractions. Let (e_j) be the elementary symmetric expressions of four rescaled roots (a_i), the original roots being (3a_i). The monic coefficient of index (j), apart from the sign, is (3^j e_j(a)).

At depth four the relevant tuple is ((e_1mod 27,e_2mod 9,e_3mod3)). Translate the four residue roots by a common element to normalize their sum to zero; 4 is invertible modulo 3. The unordered normalized root patterns are 0000, 0012, 0111, 0222, 1122, with respective ((e_2,e_3)) pairs (0,0), (2,0), (0,1), (0,2), (1,0). At fixed depth-three polynomial, a nonconstant residue pattern gives every lifted digit of (e_2) at fixed (e_1): the two differentials have rows ((1)_i) and ((e_1-a_i)_i) modulo 3 and are independent. The high digit of (e_1) is always free. A constant pattern instead supplies one (e_2) digit at fixed (e_1), since the second differential is a multiple of the first. Thus normalized (e_2=0) gives (2cdot27+9=63) children; the other two classes give 27 each. The normalization does not depend on choices of higher root digits. Exactly nine of the 27 parents have 63 children. The total at depth four is 351 out of (3^{12}).

There is a short exact replay through depth six. For depth (rge2), put (q=3^{r-2}) and let the four sorted rescaled roots run from 0 to (q-1). Keep the tuple of (e_j) reduced modulo (3^{max(r-j,0)}), except take (e_1) modulo (q). Exactly three independent choices of its final digit restore the full tuple: adding (q u) to a root does not change any (e_j) for (jge2) in the required moduli. Counts at depths 2,3,4,5,6: **3, 27, 351, 4617, 115911**. Below, the last digit of each parent (e_1) has a uniform threefold fiber, which explains the factor 3 in both the parent and child counts.

```python
from collections import Counter
from itertools import combinations_with_replacement
for r in range(2, 7):
    q = 3**(r-2)
    M = [q] + [3**max(r-j,0) for j in (2,3,4)]
    keys = set()
    for a,b,c,d in combinations_with_replacement(range(q),4):
        E = (a+b+c+d, a*b+a*c+a*d+b*c+b*d+c*d,
             a*b*c+a*b*d+a*c*d+b*c*d, a*b*c*d)
        keys.add(tuple(v % m for v,m in zip(E,M)))
    if r > 2:
        P = [max(1,m//3) for m in M]
        parents = Counter(tuple(v % m for v,m in zip(k,P)) for k in keys)
        hist = {3*k:3*v for k,v in Counter(parents.values()).items()}
    else:
        hist = {}
    print(r, 3*len(keys), sorted(hist.items()))
```

## The limit is small and positive

Write (I_n=\int_{\mathbb Z_3^n}\prod_{i<j}|x_i-x_j|_3\,dx), (I_0=I_1=1). Partition the roots by residues: if their three occupancy counts are (n_0,n_1,n_2), a cross-cell difference contributes 1 and a same-cell difference contributes (1/3) times a rescaled difference. Therefore
```
I_n = 3^(-n) sum_{n0+n1+n2=n} multinomial(n;n0,n1,n2)
                  3^(-sum binom(ni,2)) product I_ni.
```
For (n\ge2) the only self-terms have one occupied cell and sum to (3^{1-n-\binom n2}I_n). Recursion gives (I_2=3/4, I_3=189/484, I_4=2463291/19052176).

The Jacobian of the root-to-coefficient map is a Vandermonde determinant up to sign. Away from equal-root hyperplanes it is locally invertible over (mathbb Q_3); on sufficiently small balls the measure scales by its determinant absolute value. The set of coefficients with a repeated Q3-root has measure zero (it lies in the discriminant hypersurface). Every distinct split polynomial has exactly (4!) preimages. Restricting roots to (3\mathbb Z_3) contributes (3^{-4-6}) from the domain and Vandermonde; conditioning coefficients on reduction (t^4) multiplies by (3^4). Thus the fraction is (I_4/(24\cdot3^6)=3379/457252224). The finite-depth events decrease to the split locus by compactness: among all root tuples there is a nonempty compact solution set at each finite level, and these sets are nested. This proves convergence even without assuming a compatible choice of flags beforehand.

## Three archive translations

- [Berggren admissible inverse](https://github.com/eliottcassidy2000/math/blob/7753cddad9fa191984abba0e8a6b83b7666cc0c1/05-knowledge/results/chanpak_graceful_ternary_20261115/BERGGREN.md): the coefficient test substitutes for the positive-parent cone test. A valid projected endpoint does not specify which inverse branches survive; the split lift counts quantify that loss.
- [Dedekind far-coherence ladder](https://github.com/eliottcassidy2000/math/blob/f9781eeb4c678bafdcb99e422fd68fc56e579583/07-reflections/lrc-the-dedekind-ladder-of-far-coherence.md): use joint occupancy before tallying. Here this is exact: cross-residue root pairs contribute unit Jacobian weight, and same-residue clusters recursively contribute nontrivial powers. No equidistribution assumption is borrowed.
- [Pell octant and skew Young cap](https://github.com/eliottcassidy2000/math/blob/d928023fbfe7e53a33c2b85615c899f39cd79278/research/littlewood-pell-octant-chord-young-cap-chan-pak-144.md): separate the boundary correction before treating the compressed count as geometry. Here, analogously but via a different theorem, removing the diagonal changes both branch multiplicity (4!) and volume (the Vandermonde); plain root-tuple density gives the wrong coefficient density.

The next comparison is a characteristic way to select a compatible flag inside the packet, rather than an existential flag. A split polynomial can have multiple flags and the rank-four limiting density does not supply a selection or an ordinary-Aut update.
