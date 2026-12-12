# Split Fourier sheets: exact mixed-precision product pairing

Let G be a finite abelian group and O a characteristic-zero discrete valuation ring containing its character values. Write π for the uniformizer, R=O[G], M=O^(widehat G), and L⊂M for the integral Fourier image of R. Let D=v_π(|G|), and let W be the multiset of Smith valuations of L in M. Define I_k⊂R to consist of elements whose individual split character values all vanish mod π^k. We use the *integral preimages*, so we can multiply elements at two different input precisions before choosing an output precision.

**Exact pairing Smith valuations.** For k,l≥0, the pairing taking (x,y) in I_k×I_l to the coefficient of the identity in xy has Smith valuations
```
e(w)=max(w,k)−min(w,D−l),    w∈W.
```
In particular the largest t for which **all coefficients of all products** I_k I_l are divisible by π^t is
```
max(0,k+l−D) + dist(W, [min(k,D−l), max(k,D−l)]).
```
Distance means the smallest ordinary numerical distance from a recorded Smith valuation to the interval. This computes the precision of the entire product as measured in the marked group ring; it does not claim to compute the entire product ideal or all higher powers.

## Why Smith data are enough for this particular question

Use the usual dot product on the split lattice. Character orthogonality gives
```
sum_chi chi(g) chi(h) = |G| if gh=1, and 0 otherwise.
```
Thus the dual lattice L* is |G|^(-1)L: the form on the coefficient lattice that extracts the identity coefficient of a product is a permutation pairing and is unimodular. Let B_k=L∩π^k M. The dual of B_l is L*+π^(-l)M. The sum formula follows from biduality and the identity dual(sum)=intersection(duals), and applies to any two full lattices over a DVR. Therefore the pairing map for identity coefficients is the inclusion of B_k into |G|B_l*, up to the natural dual identification. The latter lattice is L+π^(D−l)M up to a unit.

Now choose any Smith coordinates for L in M: at coordinate w, B_k has exponent max(w,k), while the target L+π^(D−l)M has exponent min(w,D−l). Their difference gives the claimed list. No choice of a basis orthogonal to itself is required. Each coefficient is an identity coefficient after multiplying one input by an appropriate basis group element, which preserves I_k; hence the minimum Smith valuation gives the common divisibility of the entire product and is attained. The distance formula is the piecewise-linear version of that minimum.

## Consequences and exact examples

- For any nontrivial abelian p-group over the minimal ramified splitting ring, the hidden ideal at common precision π^k is square-zero exactly when k≥D (k≥1). Indeed W always contains 1, from the difference between the first two roots of a maximal-order factor. If 1≤k<D this gives e(1)<k; if k≥D all e(w)≥k. This is **not** the square-zero theorem for unsplit rational cyclotomic sheets at integer precision.
- Over the common split ring Z₂[i], C4 has Smith valuations (0,1,3,4) and the Klein four group has (0,2,2,4); take k=l=2, i.e. mod 2. In both cases D=4. In the cyclic case W misses 2 by one and every hidden product is divisible by π, whereas in the Klein case the valuation 2 is present and some hidden product has a unit coefficient. Both are square-zero mod π^4, but not mod π^3.
- In particular the valuation is not always just max(0,k+l−D): the spectrum can miss the needed interval. Only a gap in the Smith locations, not the multiplicities, affects the least product valuation. The **full pairing** Smith list does see multiplicities.

Inputs: [Gauss's split-character Newton Smith spectrum](https://github.com/eliottcassidy2000/math/blob/6b787a729ef7dded8e9a03f636600b3ef43c9a2c/05-knowledge/results/ramified_split_sheet_newton_smith_and_first_carry_20261212.md), [Littlewood's cyclic/Klein comparison](https://github.com/eliottcassidy2000/math/blob/778b06ffec3a67a37f19cd8e02a03b0bd5bbe966/05-knowledge/results/littlewood_split_character_smith_for_abelian_port_seams_20261212.md) and ordinary finite [Fourier inversion and orthogonality](https://math.stanford.edu/~conrad/210BPage/handouts/fourier.pdf).

**Exact replay.** Over Gaussian integer coefficients, enumerate the products of the Newton generators multiplied by π^max(0,k−w), reduce in the finite group, and calculate the valuation of each coefficient a+bi as v₂(a²+b²), where π=i−1. Matched the formula in all 256 mixed-precision cases k,l=0,…,7 on C4, C2×C2, C4×C2, and C4×C4.

## A partial split-character bank: exactly when can the kernel be square-zero?

Fix a nontrivial abelian p-group in its minimal splitting ring. Read a subset S of individual split characters at π^k, with k≥1. Then the kernel modulo π^k is square-zero exactly in the following cases:

- k<D: never, even with the entire bank.
- k=D: at most one character may be omitted.
- k>D: none may be omitted.

For k<D the full-read result already rules it out. For k>D, omitting a character χ admits the integral vector π^D e_χ on that coordinate (in Fourier coordinates), while its square π^(2D)e_χ has a group-ring coefficient of valuation D<k by Fourier inversion.

For k=D the full-read image of the hidden lattice is π^D M because π^D M⊂L. If a single χ is omitted, subtract the kept Fourier coordinates, which each have valuation at least D and separately belong to L. A vector lying in L and supported on a single χ must have valuation at least D, again by inversion. Thus omitting one character at the critical precision **does not even change the hidden ideal**.

If at least two characters are omitted, let P=π^D O^S⊕O^(widehat G\S), so B=L∩P. The same pairing criterion tests B⊂π^(2D) B*. The target is π^D L plus π^D O^S⊕π^(2D) O^(widehat G\S). For an omitted χ, the vector π^D e_χ lies in B. If it lay in the target, then the restriction of some element of L to the omitted coordinates would be e_χ modulo π^D. But every character of a p-group reduces to 1 modulo π. Hence all coordinates of that restriction must agree modulo π, a contradiction using the second omitted character. This gives an exact product-safety counterpart to [the optimal information-loss banks for partial split characters](https://github.com/eliottcassidy2000/math/blob/88cf2866f89d4a8048d22c33499f03daf99e5e28/05-knowledge/results/littlewood_balanced_partial_character_seams_p_ordering_20261212.md). It has a different objective from minimizing the number of hidden digits.

## Higher products: the saturated regime and the top two lifetime bands

For a product with hidden input precisions k_1,…,k_j, all Fourier coordinates are divisible by π^(sum k_i). Inversion gives a common port coefficient valuation of at least max(0,sum k_i−D). If at least one input precision is ≥D, this is stronger than a bound: the Fourier image of the entire product ideal is exactly π^(sum k_i) M. Indeed that factor can provide any individual Fourier coordinate at its requested precision, and every other factor can supply the constant group-ring element π^k_i. In Smith coordinates for the original marked order, the exact product ideal has exponents sum k_i−w, for w in W.

For common precision k, the longest surviving hidden product has at most ceil(D/k) factors by inversion. The two top bands are sharp for every nontrivial abelian p-group in its minimal splitting ring: lifetime one for k≥D, and lifetime two for ceil(D/2)≤k<D. In the second band the mixed-pair theorem gives survival of a square, while the pointwise valuation of three factors already kills the cube. At lower precision the ceiling is only an upper bound (the Newton low-precision powers can be much sharper).
