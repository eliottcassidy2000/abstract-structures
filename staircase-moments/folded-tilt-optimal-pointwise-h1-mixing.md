# Dyadic tilts exactly minimize pointwise H¹ mixing error

The [Sobolev speed limits](https://github.com/eliottcassidy2000/math/commit/87c37a94916a3f743ee72b1fac960e7810fb8fc1) concern an L² output. For pointwise output there is an exact minimax theorem at input order one. With the convention ‖f‖=‖f'‖_(L²[0,1]) on the mean-zero Sobolev space, the smallest possible H¹-to-L∞ error from r independent folded tilts is **1/(√3·2^r)**. Equality holds exactly for the [depth-optimal dyadic schedules](./classify-optimal-dyadic-tilt-schedules.md).

Write μ for the shift law on the unit circle, obtained by dividing the circumference-two shifts by two, and λ_j for its Fourier coefficients. These coefficients are real by symmetry: λ_j=∏_i cos(πjt_i). Expand in the orthonormal cosine basis √2 cos(jπx) on [0,1]. The squared norm of pointwise evaluation after mixing is

    (2/π²) Σ_(j≥1) λ_j² cos²(jπx)/j².

Cauchy–Schwarz gives equality in the evaluation norm by taking the corresponding weighted coefficients. The supremum is attained at x=0, where every cosine is one. Thus the problem is the exact minimum of a weighted sum of the shift law's squared Fourier biases.

Let D be the mean-zero periodic primitive of μ minus uniform measure on the unit circle, in the distributional sense. Parseval gives

    ‖D‖₂² = (1/(2π²)) Σ_(j≥1) λ_j²/j².

Between consecutive atoms D is a line of slope −1. On a gap of length ℓ its squared integral is at least ℓ³/12, with equality only if that line is centered at zero on the gap. If the actual number of atoms is A≤2^r, the gaps sum to one, so Jensen gives ‖D‖₂²≥1/(12A²). Equality requires equally spaced atoms, and centering each gap then forces their masses all equal. Thus the squared pointwise mixing norm is 4‖D‖₂²≥1/(3·4^r). A dyadic schedule produces the equally weighted regular grid and attains equality. Conversely that grid forces the exact low-mode cutoff and hence the valuation classification.

This is a continuous limiting-kernel result. It differs from merely killing the first few modes: it simultaneously controls every mode against arbitrary pointwise H¹ probes, with the optimum and equality cases fixed by the intervening gaps.


## The exact H² optimum follows from the same gaps

Use the mean-zero cosine Sobolev space with input norm ‖f''‖₂ and Neumann conditions f'(0)=f'(1)=0. The exact optimal H²-to-L∞ error is **1/(√45·4^r)**, with the same equality cases. Let D₂ be the mean-zero periodic second primitive of μ minus uniform on the unit circle. Exactly as above, pointwise evaluation is worst at x=0; Parseval gives the squared norm as 16‖D₂‖₂².

On a gap of length ℓ, D₂ has second derivative −1. With y measured from the midpoint, its least squared integral over possible affine terms is attained by ℓ²/24−y²/2, the quadratic orthogonal to both 1 and y. Its squared integral is ℓ⁵/720. For A atoms, Jensen therefore gives ‖D₂‖₂²≥1/(720 A⁴), and the squared mixing norm is at least 1/(45 A⁴). The equally weighted regular A-gon attains the gap bound: its consecutive minimizing quadratics agree at both ends and the derivative jumps by 1/A at each atom, as required. Conversely equality forces equal gaps and these same jumps. Since A≤2^r and the dyadic schedules supply all 2^r regular atoms, this proves the claim.

The degree-two case works because its gap minimizer has equal endpoint values and can actually glue. At higher derivatives the locally optimal polynomial alone need not match the endpoint traces between neighboring gaps; a local inequality is not automatically a sharp global optimum.
