# Every positive 3-adic root depth occurs infinitely often on the nonpaired Pollock cube chart

Let F(x)=(x³−x)/6. Fix the singleton index m and impose total index sum 5m. In the [pinned FCC chart](https://github.com/eliottcassidy2000/math/blob/7ce381bf4831b4dda40b1eade1950582823004b4/research/hadamard-pollock-nonpaired-pell-fcc-outside-affine-atlas.md), the other four deviations are the half-sums of X,Y,Z with an even number of minus signs. This gives the equation

    m(X²+Y²+Z²)+XYZ = m(m²+5)/3.

Whenever v₃(m)=t≥1, every integer solution satisfies **v₃(XYZ)=t−1**: the right side has valuation t−1 and the first term on the left has valuation at least t. In particular pairing, which kills XYZ, cannot work. For odd m the shared FCC/BCC grid also remains impossible by reducing the original equation multiplied by 3 modulo 4.

**Claim.** Each fixed t≥1 has infinitely many odd roots of valuation t with five distinct positive tetrahedral summands in this chart. This is a result about the representation and its essential cubic interaction, not additional coverage outside the affine atlas for depths t≥2 (that atlas already covers m=0 mod 9).

## Three seeds and one lifted coordinate

Put m=3k, Z=k, X−Y=r, X+Y=L. Substitution gives the norm equation

    24k²−7L²=5r²−20.

The four indices are (7k±L)/2 and (5k±r)/2. The matrix M=[[337,182],[624,337]] preserves the equation, odd k,L, and positive k,L. Three valid seeds (k,L,r), checked by substitution, are (45,75,43), (675,1095,713), (8505,14835,6253). Seed lists are respectively (195,120,134,91,135), (2910,1815,2044,1331,2025), and (37185,22350,24389,18136,25515), including the singleton. For later iterates, r stays fixed and 1.6 < L/k < sqrt(24/7) < 1.86 (true initially and the ratio increases toward sqrt(24/7), by the norm equation and growing k). Also k >337 k_initial > 8r. So the order is (7k+L)/2 > 3k > (7k−L)/2 > (5k+r)/2 > (5k−r)/2≥2. This is consistent with the separate [exact positive inner region](https://github.com/eliottcassidy2000/abstract-structures/blob/e7bf505340f3f98a0d849a8fff387b867e30d8a8/abstract-concepts/pollock-pinned-fcc-shell-exact-positive-region.md); the direct bounds also ensure distinctness.

On all three seeds write (k,L)=3(K,J). Set Q=M³. Exact multiplication gives

    Q ≡ I + 27 [[0,2],[0,0]] mod 81.

The original m=75 family gives depth 1. On the first two new seeds, K=15 and 225 respectively, and every Q-iterate keeps K fixed mod 27. They give depths 3 and 4. For the third seed (K,J)=(2835,4945), K is zero mod 27 and J=1 mod 3. Modulo 3, M acts on K by adding 2J with J fixed. The two nonzero phases mod 3 therefore have depth 2. On the phase Q^j, write D_j=K_j/27. By the binomial theorem, Q^(3^s) ≡ I + 3^(3+s)[[0,2],[0,0]] mod 3^(4+s). It follows that D_(j+3^s)−D_j≡2·3^s mod 3^(s+1). Inductively j↦D_j permutes the residue classes modulo every 3^s. Thus every depth t≥5 occurs with frequency 2/3^(t−3) among **all** M-iteration indices of that seed. The other 2/3 of the indices have depth 2. Infinite recurrence follows for each specified depth, and roots strictly increase. Direct BigInt replay of the first 20 representations of each seed and of the scaled coordinate through modulus 3^8 agrees.

Compare the [frozen seven and regular 23 clocks](https://github.com/eliottcassidy2000/math/blob/751516b23d1ff09f090c9d0f8c40e4bca260ccec/research/riemann-pollock-pell-frozen-seven-and-independent-clocks.md): here the regular digit direction starts only after division by 27. The [observed affine escape period](https://github.com/eliottcassidy2000/math/blob/d7b2ec19766cc0ce3612a217b0894b562bf827ce/research/pollock-pell-outside-affine-atlas-exact-phase-density.md) and this valuation distribution measure different things. Likewise [moving the singleton by one](https://github.com/eliottcassidy2000/math/blob/16cc5a42ee232b610388d19b2aa22ee5420da546/research/shannon-pollock-unit-singleton-repairs-pinned-cube.md) repairs a different local obstruction, on the prime-to-3 side; the constructions here do not rely on that local repair.

## Three older mechanisms

- [Tournament closed-walk trace, T817](https://github.com/eliottcassidy2000/math/blob/b2af1c8085c1891371ed603f83c48c07644c299c/00-navigation/TANGENTS.md): a trace starts confusing simple cycles with intersecting triangles at order six. Here the quadratic-radius observer likewise loses the intersection term XYZ; retaining its valuation separates all the above roots from the paired chart.
- [Anchored mixed-Haar versus the projective slope pencil](https://github.com/eliottcassidy2000/math/blob/0e0a6217d6c7a16b56cd5dccd19dd2de030669dd/01-canon/theorems/THM-3505-r5-projective-slope-pencil-and-anchored-haar-basis.md): just as some nonzero responses disappear in the anchored basis, a primitive displacement visible in the full Pell state need not be visible in the marked scalar. Here the exact repair is to keep J as a unit and divide the first coordinate's increment by 27 before testing transversality.
- [Golden-unit and Pisano clocks](https://github.com/eliottcassidy2000/math/blob/b23722bbeb98a89084bc9f6edf4d8a982ce50d2b/05-knowledge/results/strong_balance_pisano_golden_eleven_20261014.md): a return at the first prime depth is not a return at higher depth. The matrix lift isolates the exact next nonzero digit; finite-depth return is a congruence fact, not a statement about global positive representations.

**Gilbreath test suggested by the same observer distinction.** On any nonnegative difference row whose entries are even, divide by 2 and reduce modulo 3. The next halved row is the signed linear difference modulo 3 with the signs chosen by the actual comparisons. A mod-3 nonzero terminal value certifies a nonzero halved interior difference even when its Rule-90 parity is zero; it does not certify the comparison signs, bound the integer magnitude, or constrain actual prime adjacency. A concrete test is whether comparisons along a surviving Lucas cone expose any prime-specific mod-3 exclusion rather than merely separating synthetic tapes.
