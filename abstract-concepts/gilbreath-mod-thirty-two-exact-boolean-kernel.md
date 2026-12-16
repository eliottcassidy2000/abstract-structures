# The complete Boolean kernel of the full-width Gilbreath bank modulo 32

The independently concurrent [all-precision count](https://github.com/eliottcassidy2000/math/blob/f1462b1d845ac5f17ea478485a091cc4997a4b48/research/gilbreath-joint-apex-all-binary-precisions-exact-wide-count.md) gives the optimum. At modulus 32 one can classify **every** balanced Boolean component, not just exhibit an optimal partition. Throughout, overlap precision is 16 and k covers a full period. Put P equal to the least power of two at least n, with n the Pascal prefix charge exponent.

For P≥16, every balanced indicator is exactly a repetition of a binary word of length r=P/4. For 2r<n<5r/2 that word must satisfy the cyclic equation `(1+E)^(n−3r/2) v=0` over F₂, where E shifts by one. For 5r/2≤n≤4r every word of length r is allowed. In particular, even in the latter part of the band no balanced component of full period P/2 exists, though a minimum-count proof need not eliminate such components. These are statements about bulk interval readouts, not bounds on prime heights.

## Two successive drops

The mod-two Pascal equation gives Boolean period P; k≥P supplies all rotations. Write G_n=(1−X)(1+X)^(n−1), and write V(X) for the indicator, reversing indices if needed for convolution. Then G_n V=0 modulo (16,X^P−1). Evaluating at a primitive P-th root ζ gives v₂(G_n(ζ))=2n/P≤2, by the primitive dyadic valuation derived in the [mod-sixteen companion note](https://github.com/eliottcassidy2000/abstract-structures/blob/1db11caf41ce307b4bfcaa362606e73f1cebfd51/abstract-concepts/gilbreath-full-width-mod-sixteen-cyclotomic-veto.md). Thus V(ζ) is divisible by 2. With q=P/2, the coefficients in the integral basis 1,ζ,…,ζ^(q−1) are v_i−v_(i+q), integers in {−1,0,1}. Divisibility by 2 forces them all to vanish. The power basis assertion follows from the Eisenstein polynomial of ζ−1: its powers have distinct fractional valuations, and the change of basis is integral unimodular.

On this q-cycle, q≥4, put Y=1+X and Z=X^(q/2). The binomial reduction Y^q≡2(1+Z) modulo four gives Y^(2q)≡8(1+Z) modulo sixteen after squaring. In particular multiplication by 1+X kills Y^(2q−1) modulo eight; its coefficients alternate. The constant 1+binom(2q−1,q) is 4 modulo eight (see the prior note), hence every coefficient is 4. It follows that
```
G_(2q) ≡ 8[(1+X+…+X^(q−1)) + 1+X^(q/2)]  (mod 16 on the q-cycle).
```
After dividing by eight the polynomial over F₂ is Y^(q/2)(1+Y^(q/2−1)), with the second factor a unit in the cyclic ring. Any solution at n≤2q also solves this endpoint equation (multiply by Y^(2q−n)). Thus the indicator really has period ≤q/2=P/4.

Now on the r-cycle use the same identity with q replaced by r. For n=2r+j, G_n divided by eight is Y^(r/2+j) times a unit. This proves both directions of the claimed classification.

## Count and verification

In the lower part of the band all nonempty reduced indicators have even weight, and the antipodal pairs of the r-cycle attain r/2 components. Above the threshold all r residue classes can be isolated. The first eight rows have component counts (1,2,2,2,2,2,2,2), by direct small cycles. Thus for N≥8 the full-width total at k≥N is Nk+17N²/48+N/4−11/3, including 5,559 at N=k=64. The reduced polynomial identity was checked in 1,016 rows for cyclic lengths 4 through 256; every Boolean indicator was directly enumerated at full periods through 16. No claim of exclusive priority: the separate all-precision derivations agree on the query budget.

## Archive connections

- [Unit-norm rotations and the cyclotomic floor](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/the-unit-norm-group-the-rotation-rank-and-the-cyclotomic-floor-s699.md): a named primitive character distinguishes what the aggregate forgets. Here its valuation proves literal equality of the paired indicator bits.
- [Tucker/Ky-Fan lonely-runner pairing](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/kyfan-tucker-ham-sandwich-the-even-parity-of-LRC-opus-20260629.md): pairing is valid only on the reduced marked address cycle; it does not justify grouping arbitrary antipodes in the original bank.
- [Corrected Platonic archive](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/the-five-platonic-tournaments.md): an exact four-to-one residue quotient retains a specified marking; cardinality alone does not make it a four-vertex tournament interface.
