# A Frobenius-equivariant palette on every nonsingleton eigen-support

The [quadratic-line theorem](https://github.com/eliottcassidy2000/abstract-structures/commit/5272d108851d445d16d2e7b1ca435bfff6326218) ceases to prove perfect linewise packing at v₃(degree)=v₃(p+1). A different decomposition still yields a perfect Frobenius-equivariant packing on the union of **all vectors with at least two nonzero eigencoordinates**. The remaining issue is localized to singleton eigenlines, and individual sign-paired eigenplanes have a genuine counting obstruction even if cross-line triples are allowed inside each plane.

Let p be odd, p≡2 mod3, b=v₃(p+1), K=F_(p²), L=F_(p^(2N)) with N=3^e and e≤b. Let H=<2>≤F_p^×. Fix a primitive Nth root ζ in K. Write F for p-Frobenius, and use the K-linear eigenlines E_i of F² with eigenvalues ζ^i. Each eigenline exists: the cyclic equation z^(p²−1)=ζ^i is soluble since the norm exponent is N modulo N. Nonzero solutions make one K-line, and the N lines of distinct eigenvalues form a basis. F permutes their labels by i↦−i, acting semilinearly on coordinates.

For a nonempty support S, its nonzero coordinate bank is (K^×)^S/H with H diagonal. For a nontrivial cubic character χ_S on this bank, any physical triple with three distinct colors tiles that bank by multiplication by its kernel. This action preserves coordinatewise Schur addition; choosing one seed of each color makes the translated triples disjoint, with one point in each of the three cosets.

## Nonsymmetric supports

When S≠−S and |S|≥2, choose a nonzero exponent vector k_i mod3 with sum i k_i=0 mod3, possible because there is just one linear constraint. Take χ_S(z)=product χ(z_i)^k_i with χ a cubic character on K. Then χ_S of the F² scalar vector is 1. To choose the Schur seed {t,1−t,1}, take a trace-one t_i of nontrivial cubic color at one coordinate with k_i≠0, and take t_j=1/2 in F_p elsewhere. The resulting two colors are opposite nontrivial ones. (The trace-one existence is the [quadratic seed lemma](https://github.com/eliottcassidy2000/math/commit/e597772bd779d87c46e7444d39a8ac7f22c4ba54).) The kernel tiling is F²-invariant; transport it by F to −S.

## Symmetric supports

Write F on S as C times φ, where φ conjugates all K entries and swaps the opposite labels, and C is the fixed nonzero frame vector. If 0∈S use the cubic character of that coordinate. Otherwise use the product of the cubic characters at any opposite pair. In both cases χ_S(φ(z))=χ_S(z)^−1. Take the same nontrivially colored trace-one t at every coordinate: χ_S(t) is nontrivial (the power is one or two), and φ swaps t with 1−t. Choose a common multiplicative translation w of the seed such that χ_S(C φ(w)/w)=1. This is possible because χ_S(C φ(w)/w)=χ_S(C)χ_S(w)^−2, and −2 is invertible mod3. The translated kernel packing is now F-invariant. This includes every symmetric support with at least two coordinates. Good singleton supports can already be handled by their usual line first-return rule.

## Why even a bad opposite eigenplane cannot resolve itself at the threshold

At e=b and odd |H|, let i be prime to 3. In the plane E_i⊕E_−i, F² of order N acts freely on every nonzero H-orbit. No packet can have a nontrivial three-cycle stabilizer, by the [moving-layer obstruction](https://github.com/eliottcassidy2000/math/commit/d6f6413c783bc461b0b1ebfb0d5aa467c5b5677a) (the irreducible quadratic 3-cycle relation would require −1 in H). Thus an invariant matching must use whole groups of three F²-orbits. But the number of such orbits is (p⁴−1)/(|H|N), prime to 3. So perfect packing is impossible inside each such eigenplane independently.

There is a literal exchange available inside the plane: choose opposite bases using the involution R=F^N, so R(x,y)=(y^p,x^p), and F²(x,y)=(c x,c^−1 y). The graph (x,x^p) in the mixed support can absorb *all* pure points by (x,0)+(0,x^p)=(x,x^p), compatibly with both actions. The remaining mixed points have nonzero orbit remainder, so this relocation is not a perfect repair. Any complete threshold proof would have to trade across different opposite eigenplanes, rather than simply rematch points within each one.
