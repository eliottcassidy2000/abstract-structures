# When a shared orientation first needs r elements: all primes and the equality case

This combines the [one-element kernel cover](https://github.com/eliottcassidy2000/each-problem/commit/63dc5711340ada2d16ed74d79977db8b6d387375), [binary matroid detector](https://github.com/eliottcassidy2000/each-problem/commit/2395803897b37bb206f6e26db74c93ab0ebb9407), and [variable-source binary equality case](https://github.com/eliottcassidy2000/each-problem/commit/146183566561b814ae87554ad96858833e904678). It counts actual simultaneous group elements, not polarization slots or the degree of a word.

**Fixed finite abelian source A.** Write X=Â additively, a=dim X[2], b_p=dim (2X)[p]. For r≥2 let p be the least prime with b_p≥r. If none exists, no two nonconjugate homomorphisms A→SO(2m,C) agree up to simultaneous SO-conjugacy on every (r−1)-tuple. Otherwise the first possible m is

    m = 1+p+...+p^(r−1).

At this threshold the squared characters must represent **each projective point in one r-dimensional p-space exactly once**, with no higher powers or mixed orders in those squares. The number of unordered split pairs, retaining source labels, is

    GaussianBinomial(b_p,r;p) · ((p−1)·2^a / 2)^m.

Here the formula counts conjugacy classes, not embeddings. At p=2 every square has two inverse lifts among 2^a lifts; at odd p the p−1 choices of nonzero multiple are also paired by inversion.

### Proof

Agreement on singletons gives the same standard character and hence an orthogonal intertwiner. As in the linked proofs, splitting means there are only pairs of mutually inverse non-self-dual character spaces; the orientation test is to hit each of the m nonzero squares ψ_i=2χ_i by a tuple, i.e. some tested element lies outside its kernel.

For each ψ_i choose one prime p_i dividing its order, and replace it by a power of exact order p_i. This enlarges the kernel, so any tuple hitting the replacement list also hits the original. These new tests live in independent prime-primary coordinates of A. If every (r−1)-tuple fails, one prime block must itself fail on every such tuple: otherwise combine the successful tuples coordinate by coordinate. That block needs rank at least r, as a dual basis of smaller rank would suffice.

In a p-block of k nonzero forms, a uniform first mark misses k/p on average. The identity misses k, so some mark misses strictly fewer than k/p when k>0. Induction from one label gives the lower bound 1+p+...+p^(r−1). All projective points of a rank-r space attain it by the annihilator test. Thus at equality all labels are in a single block for the least eligible p.

For rigidity set M(g)=number missed in the replacement list of minimum size m. Every g leaves at least (m−1)/p missed; hence F=pM−(m−1)≥0 with mean one. Its nontrivial Fourier coefficients count multiplicities of projective points since p times a kernel indicator is the sum of all p characters on its frequency line. Each such multiplicity is ≤1 by nonnegativity. Equality puts the support of F inside the corresponding kernel. F is therefore supported on the common kernel and there equals 1+(p−1)m=p^r. The span has rank r and every projective point occurs.

Finally no replacement could have strictly enlarged its kernel. For a named projective label, choose r−1 marks whose evaluations on the r-space have exactly that line as common annihilator. These marks hit every other original label. If its own original kernel were strictly smaller than the replacement kernel, either one mark already escapes it or one can multiply the first mark by an element of the replacement kernel outside the original kernel. In the latter step one must preserve the other evaluations: choose this multiplier in the **common** replacement kernel. Such a multiplier exists because the quotient by that common kernel has exponent p, while a strictly enlarged kernel means the original character order exceeds p. This yields a contradiction. Counting the r-spaces and choosing lifts independently gives the formula.

### Consequences for marked towers

For abelianization of a free pro-p group of rank d at level p^h, b_p=d for odd p and h≥1; for p=2 it is d only for h≥2, and zero at h=1. At odd p the first two-input target is SO(2p+2), and the r-input jump has a projective (not just binary) explanation. A common unit power on the abelianized generators preserves every incidence test, even on the entire tower: it leaves all character kernels fixed. It need not preserve the character values, and a covering test is not a reconstruction of the automorphism. The mark in the [GT assembly](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/GrothendieckTeichmuller/Assembly/GrothendieckTeichmuller/Main.lean#L129-L136) and the actual [pro-p Hom assembly](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AnabelianGeometry/ProPGrothendieckConjecture/Main.lean#L9-L20) are far stronger data.

The equality-case test success probability for k uniform marks is ∏_{j=0}^{r−1}(1−p^{j−k}) for k≥r by counting full-rank maps, and zero for k<r. For a mod-4 source of rank three this reproduces the Fano case; for elementary exponent three, rank three, the seven binary points become thirteen ternary projective points and the minimal target is SO₂₆.
