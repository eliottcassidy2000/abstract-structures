# One marked four-tournament matrix: doubled free glue, sandwich decoder, and the signed rail

Start with [the four-tile passage counts](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/overlap-transfer-and-square-palette-deficit.md), [the free-glue rank criterion](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md), and [the signed table and offset rail](https://github.com/eliottcassidy2000/math/blob/4eddda5375d4a48eedb312faa3fa6fa26fc236c4/research/heraclitus_fermat_offset_bott_wedge_two_sided_collatz_rail_20261215.md). The separate introduction of the four tiling counts as quadratic labels is a model, not an identification of all tournament incidence with a discriminant form.

## The same four-by-four matrix in three places

Use the integral skew adjacency matrix C of a directed triangle with a sink, with the sink in the first position:
```
C = [ 0 -1 -1 -1
      1  0 -1  1
      1  1  0 -1
      1 -1  1  0 ].
Cᵀ C = 3I, C² = −3I, det C=9.
```
In the basis (1,i,j,k) this is also left multiplication by i+j+k in the quaternion algebra H ≅ Cl(0,2). Pairwise anticommutation gives C²=−3I; it is a finite Clifford carrier, not a period-eight assertion.

As a tournament this is one of the singleton-tiling classes, not the five-tiling strongly connected class. The last coordinate can keep the five-tiling label when C is used as a *marked* map between copies of the entire palette. The 64 labelled four-tournaments contain exactly 16 skew conference matrices of norm 3: the two triangle-plus-source/sink classes (eight labellings each). Indeed their Pfaffians are ±3; each of the three products in the Pfaffian uses its own two bits, and all three signed products agree in 16 boards. This locates the mixer without mistaking it for the class on which the count is 5.

### 1. Doubled free gluing with an explicit map

Let D=diag(1,1,1,5), q(x)=xᵀDx/8 mod 1 on (Z/4)^4. All q-isotropic binary vectors have Hamming weight divisible by four, so the original palette has only a rank-one binary shadow. The all-ones vector lifts, giving a maximal isotropic subgroup of type Z/4 × (Z/2)^2 but no free rank two.

The doubled palette has a free rank-four gluing explicitly: **the graph of C**. In CᵀDC+D the off-diagonal entries are 0 mod 4 and the diagonal is 0 mod 8. Proof: D=I+4E₄₄, CᵀC=3I, and the last row of C has three odd entries and zero at the last position. Adjunction of the same palette once is therefore the minimal repeated-copy repair. The same computation works whenever all four odd labels are congruent modulo four and their sum is 0 mod 8: relative to their common sign, the number of labels shifted by 4 is odd, and each column omits exactly one of them or one of their complements.

Modulo 2 the graph is (x,(J+I)x). If x has even weight, the second block equals x. If x has odd weight, it is the complement. The weight enumerator is 1+14z⁴+z⁸, the binary extended Hamming/E8 code. For this fixed graph shadow the 128 free lifts can be counted without invoking the general count. Write U=C+2X, X binary. Put Y=CᵀX mod 2. The off-diagonal congruences make Y symmetric. On the diagonal the square condition imposes Xᵢᵢ=0, since in column i exactly the zero position can contribute an uncanceled change. Since X=(J+I)Y mod 2, the off-diagonal part of Y is an even-degree graph on K₄: dimension 3, while the four diagonal bits are free. Thus there are 2^7=128 graphs in these marked coordinates. The replay scanned all 65,536 candidate matrices U, confirming the count. This agrees with the archived general binary-shadow count; it supplies a concrete parameterization.

### 2. Ternary twin-sandwich marks and the missing vertex

The same C has rank two modulo 3. Its kernel equals its image, is self-dual for the dot product, and has minimum weight three: every nonzero vector in it has weight divisible by three (self-pairing). Explicitly,
```
v(a,b)=(a,b,b−a,a+b)
Cv(a,b)=(-3b,3a,0,0).
```
This is the ternary [4,2,3] tetracode. In the [2,4,6,8 sandwich](https://github.com/eliottcassidy2000/math/blob/76d030fe6527951eab7d4c137a980e9ac40e7ab5/05-knowledge/results/twin_sandwich_2468_tetrahedral_gate_20261209.md), put a=m−1 and b=m+1. At m=2,4,6,8, the unique zero coordinate in v mod 3 is respectively 2,1,4,2 (one-based). Thus the 2/8 alias and the missing live vertex 6 are built into the same kernel. Preserve Cv/3 modulo 9, and 2 and 8 separate because b is 3 versus 0 mod 9. Merely saving Cv modulo 9 gives only b mod 3 and does not separate them: the divided read needs level 27 if produced from an undivided residue. This recovers the precise depth of the ternary mark, not a claim about prime-tuples. The odd wedge at 21 still has no common sign: the map's determinant is already a warning at 3, but its dyadic anti-isometry neither tests nor repairs the common CRT sign.

### 3. Quadratic channel and the two-sided rail

Set Q=C/2. Then QᵀQ=(3/4)I and Q²=−(3/4)I. The marked two-step operator −Q² acts on every rational line by precisely the 3/4 rail multiplier. Integral input h eᵢ allows j forward and k backward applications of this two-step operator on that integral line iff 4ʲ3ᵏ divides h. Thus the archived candidate bound transports verbatim: both depth registers survive in the physical matrix (not in its reduction mod an odd composite). For primitive vectors the same check holds for their integer scalar. Do not assert this matrix drives general Collatz or maps actual twin-prime centers to other prime centers.

The [archived sharp growth lemma for the 9/4 proof](https://github.com/eliottcassidy2000/math/blob/66502235a02069f2743e43ae58dedf8a6766bf0f/01-canon/theorems/THM-4568-the-nine-fourths-growth-lemma-is-exactly-sharp.md) and [October matrix-multiplication source](https://github.com/openai/math/blob/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/build/paper.tex) distinguish an aspect-ratio tripling and a rank threshold t=3/4, with 3t=9/4. Here the two numbers have literal separate operators: QᵀQ has multiplier 3/4, whereas (−C²/2)²=(9/4)I is the squared 3/2 expansion. Dividing the four-step C⁴ by 16 instead of 4 gives 9/16, not 9/4. This dictionary does not imply any tensor-rank theorem or improve the exponent. What transfers exactly is a marked numerator, its denominator budget, and the two different local reductions.
