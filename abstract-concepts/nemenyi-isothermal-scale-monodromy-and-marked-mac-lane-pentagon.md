# Neményi's five stress parameters with scale holonomy

The [archived Neményi–Mac Lane bridge](https://github.com/eliottcassidy2000/math/blob/ee6d2cc979d4016d3411d22dfeccd0cf547a57c1/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209/README.md) samples a single Airy field in two ways and rebrackets marked graph spans. The [global period theorem](https://github.com/eliottcassidy2000/math/blob/ee6d2cc979d4016d3411d22dfeccd0cf547a57c1/05-knowledge/results/session285_five_web_20261112/bridges/PERIOD_FIBERS.md) assumes the squared derivative h of its isothermal chart is single-valued; its pressure holonomy is then additive and commutators are invisible. The exact extension below removes that assumption. **A regular net can have five local stress parameters, only one global stress parameter, and noncommuting local stress continuations, while every marked comparison pentagon still commutes.** This concerns stresses under the archived body-force-free, harmonic-trace convention, not boundary tractions or globally single-valued displacement.

## The new global alternative

Let Ω be a connected plane domain, with a regular unordered isothermal net. Write h=(f′)² in a local chart. Because the net keeps the two axes but not their ordering, two such h's have a nowhere-zero real holomorphic ratio on a connected overlap, hence a nonzero real constant ratio. On the universal cover, choose one continuation h. For a deck loop γ let h(γx)=χ(γ)h(x), χ(γ)∈R×. This is a character. For instance h=z on the punctured plane is single-valued even though its square root changes sign; the relevant character is for **h**, not for the square root.

Using p=σxx+σyy and q=σxx−σyy−2iσxy, the [local classification](https://github.com/eliottcassidy2000/math/blob/ee6d2cc979d4016d3411d22dfeccd0cf547a57c1/05-knowledge/results/session285_five_web_20261112/stress/PROOF.md) writes
```
q = h R,                  R = a|z|²+bz+conj(b)conj(z)+c,
p = d − 2 Re ∫ h(z)(az+conj(b)) dz .
```
Here a,c,d are real, b is complex, the primitive starts at the marked basepoint, and z is the original physical plane coordinate. In the universal cover the four polynomial coefficients of R are constant: on overlaps the polynomials agree and coefficients are unique. Thus a deck-invariant q, if χ is nontrivial, forces R=0. Equilibrium then forces p constant. Conversely every constant hydrostatic stress is global. So **nontrivial χ leaves exactly one dimension, with no globally distinguished principal axes**. If χ is trivial, the previous period theorem applies unchanged, giving dimension 5 minus the rank of the real pressure-period rows (between 2 and 5).

There is a direct test on the net. Let β be the differential of any local choice of arg h. With *dx=dy and *dy=−dx, the Cauchy–Riemann equations give d log|h|=−*β. Across overlaps the argument changes by a constant multiple of π, so β and *β descend. For any loop, χ=1 exactly if ∮β is an even multiple of π and ∮*β=0. For example h=z^(1/2) on an annulus fails only the sign check, while h=z^(iα), α nonzero real, fails only the magnitude check. Both give genuine local isothermal foliations.

## Twisted pressure carries, and what the pentagon preserves

Put v=(a,Re b,Im b,c). On deck loops define the real row
`L_γ(v)=−2 Re ∫_(x₀ to γx₀) h(z)(az+conj(b)) dz`.
Take γη to mean first walking γ, then the γ-translate of η, so
`L_(γη)=L_γ+χ(γ)L_η`.
Analytic continuation of the local stress germ, expressed back in the original basepoint chart, is
`M_γ(v,d)=(χ(γ)v,d+L_γ(v))`.
Thus M_(γη)=M_η M_γ in chronological notation. The pressure row is a **twisted**, not additive, loop carry. With χ≠1 the entire image is commutative iff all L_γ=(χ(γ)−1)F for one linear row F: compare L_γ+χ(γ)L_η with the reverse order and fix one loop with χ≠1. Changing the pressure anchor to d+F′v adds (χ−1)F′ to the rows, so a genuine commutator cannot be removed by that gauge.

Split any path into four consecutive arcs and use the graph span of each transport. Every parenthesization has the same flattened record (s₀,s₁,s₂,s₃,s₄), with one named state at each interface. Associators literally preserve those states. The two paths of [Mac Lane's pentagon](https://www.mscs.dal.ca/~selinger/papers/papers/graphical-bib/public/MacLane-natural-associativity-and-commutativity-1963.pdf#page=6) therefore agree even when swapping two loops changes the pressure. Composition of a fixed ordered list and changing its order are different operations. Moreover tr(M_γ)=4χ(γ)+1, so even traces of every word do not measure the pressure commutator.

## Two holes already realize a hidden noncommuting return

On Ω=C minus {0,1}, set h=z^(iα)/(z−1) for real α≠0 and choose the branch near 1 with log 1=0. Let γ₀ and γ₁ be positive based loops about those two holes along that branch. Then χ(γ₀)=exp(−2πα), χ(γ₁)=1. Since Res₁ h=1 and Res₁ zh=1, one has L_γ₁(v)=−4π Im b. At a=0,b=−i the loop about 1 adds 4π to p. The two orders of the loops leave the same amplitude but their pressures differ by **4π(exp(−2πα)−1)** (first 0 then 1 minus the reverse order). This cannot be blamed on a sign choice of sqrt h or on failure of a pentagon. With one hole and abelian fundamental group such an example is impossible.

## Any desired number of independent pressure commutator rows, up to three

On C minus {0,b₁,…,bᵣ}, with distinct positive real b_j, take
`h(z)=z^(iα) exp(g(z)) / Π_j(z−b_j)²`
with g a complex polynomial. Choose branches along the specified based paths. Near b_j write the Laurent terms as A_j/(z−b_j)²+B_j/(z−b_j); A_j must be nonzero. They can otherwise be prescribed independently: writing h=k_j exp(g)/(z−b_j)² with analytic nonzero k_j, prescribe g(b_j)=log(A_j/k_j(b_j)) and g′(b_j)=B_j/A_j−k′_j(b_j)/k_j(b_j), then use Hermite interpolation. There are no additional zeros of h. On (a,Re b,Im b), the pressure row is 4π times
`[ Im(b_j B_j+A_j), Im B_j, −Re B_j ]`.
Every real row can therefore be set as desired, by choosing B_j and the imaginary part of A_j and choosing its real part nonzero. Each loop around b_j has χ=1, so its commutator against the scaling loop has that row multiplied by a fixed nonzero factor. In particular ranks 0,1,2,3 are all attained (with up to three additional holes); no higher rank can arise because the pressure derivative never sees c. This is an actual local isothermal-net construction, not an assumption that an arbitrary comparison matrix comes from elasticity.

## Three archive comparisons

- [The PSL(2,7) local-square certificate](https://github.com/eliottcassidy2000/math/blob/792c76dc788babf48a2a36fbb31bac2176bd23b9/05-knowledge/hypotheses/HYP-3832-psl27-cochain-certificate-cocycle-soundness.md): its vanishing square checks did not kill the ambient H¹. Here the associative pentagon similarly does not kill an actual loop carry, though the coefficient system is now the real character χ.
- [The simplex backbone register](https://github.com/eliottcassidy2000/math/blob/73d5bdb96568809cea6694b03496957a5bc4c09a/04-computation/simplex_dimensions_s133.py): a fixed backbone and the full edge cochain retain different dimensions. Here keeping only the endpoint amplitudes (or traces) loses the pressure row even on the same path backbone.
- [The relations-versus-endpoints atlas](https://github.com/eliottcassidy2000/math/blob/608ce5eae55951e92f081d4a0f51f7a4344e1334/05-knowledge/hypotheses/HYP-3563-relations-not-things-the-relational-reframe.md): compare actual composable relations rather than just the endpoints. The normalized commutator above is a falsifier of the endpoint-only comparison, not of the marked graph-span pentagon.
