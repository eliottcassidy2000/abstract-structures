# The four-tournament gluing bit is a Rule 90 window

## The marked model

The four unrooted size-four tournament tiling fibers have sizes (1,1,1,5). The [Bott binary-shadow calculation](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md) puts these four labels on the diagonal form q(v)=Σ aᵢvᵢ²/8 mod 1 over (Z/4)⁴. This assignment of a form to the four counts is a model; the form is not declared intrinsic to arbitrary tournament maps.

The all-odd vectors are isotropic since all odd squares are 1 mod 8 and the labels sum to 8. The only possible nonzero binary isotropic word is 1111: the labels are all 1 mod 4. The maximal isotropic groups have binary image exactly <1111>, and their even kernel is 2 times the even-weight binary code. An all-odd generator vᵢ=1+2sᵢ therefore determines one of exactly two groups according to b=Σsᵢ mod 2. Adding an even kernel element changes an even number of signs and leaves b unchanged. This bit is a quotient of four marked coordinate signs, not a tournament edge bit.

## Overlap and a sharp global test

Use adjacent length-four windows; overlapping windows must retain the same coordinate signs on shared sites. For a compatible sign tape x, the local gluing bits are

    bᵢ = xᵢ ⊕ xᵢ₊₁ ⊕ xᵢ₊₂ ⊕ xᵢ₊₃.

The stencil is (1+X)³ over F₂. It is three steps of Rule 90 in sheared coordinates: (X⁻¹+X)³=X⁻³(1+X²)³, and each spatial parity sublattice gives the four consecutive taps after reindexing. In particular adjacent windows satisfy bᵢ⊕bᵢ₊₁=xᵢ⊕xᵢ₊₄: the three shared sites cancel. On a path every prescribed finite bit row with m windows has precisely eight sign preimages of length m+3, one for each choice of the first three signs.

On a cycle of N sites, let k=min(3, 2^v₂(N)). Exactly 2^(N−k) bit rows lift; each has exactly 2^k sign preimages. A bit row lifts iff its cyclic polynomial is divisible by (X+1)^k (reverse the indexing or multiply by a unit for the forward stencil). Indeed gcd((X+1)^3,X^N−1)=(X+1)^k. Thus the quotient-ring multiplication has kernel size 2^k and image the multiples of this gcd. If the diagonal labels themselves must agree at overlaps, use the periodic marking 1,1,1,5, so 4 divides N. Then there are exactly eight preimages when the XOR sums in the four index classes mod 4 are all equal, and none otherwise. Equivalently, (X+1)³=1+X+X²+X³, and reducing the bit polynomial modulo X⁴−1 tests whether its four residue-class sums are the same. The N formula without the 4-divisibility condition describes the sign-only model with local, not globally fixed, label placement. Direct enumeration checks the cyclic count for 1≤N≤12.

The same ring proof works for depth d: the locally compatible signed output uses the Pascal stencil (1+X)^d and the global boundary deletes exactly min(d,2^v₂(N)) independent binary coordinates. Lucas sparsity controls which sites a view sees; the repeated root at X=1 controls which *cyclic combinations of views* are possible. Neither condition alone proves anything about prime gaps or tournament path counts.

## Comparison with the signed wedge

For an odd prime power p^e, the common sign σ in z²=2σ is allowed exactly for both signs at p=1 mod 8, only − at 3, neither at 5, only + at 7. This follows from the quadratic characters of 2 and −1 and Hensel lifting. An odd composite modulus admits a global sign iff its prime factors avoid class 5 and do not simultaneously include classes 3 and 7. Thus 21 fails despite all its local slots having solutions. The Rule 90 ring obstruction is a different compatibility law on the same type of question: not whether each local lift exists, but whether all local lifts can read one shared set of marked states.
