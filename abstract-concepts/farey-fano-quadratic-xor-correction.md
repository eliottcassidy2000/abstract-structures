# The seven-position Farey address has a quadratic XOR correction

**Start in the atlas.** The [two Fano registers](farey-odd-link-parity-two-fano-registers.md) identify a Farey obstruction as (x,λ) in U⊕U*, with U=F₂³. The [seven-position address card](https://github.com/eliottcassidy2000/abstract-structures/blob/23c2a3efbd29c364442a2164bdef22b15be20dd2/abstract-concepts/farey-fano-registers-tiling-cube-equivariance-gap.md) proves an equivariant bijection to the even subsets of the seven nonzero vectors P, but shows that permutation-equivariant linear encodings require fourteen positions. What exactly does raw XOR do on the seven-position address?

## The correction is the plane complementary to a line

Let L(λ)={p∈P:λ(p)=1}, and put s(0)=empty, s(x)=P−{x} for x≠0. The atlas's table is exactly
```
f(x,λ) = s(x) XOR L(λ).
```
The vector sum σ of a subset gives σf=x; L identifies the kernel with U*. If x,y are independent, the symmetric difference of s(x), s(y) and s(x+y) is the complement of the Fano line {x,y,x+y}. It equals L(B(x,y)), where
```
B(x,y)(z) = det(x,y,z)
```
in F₂. If x,y are dependent the same formula gives zero. Consequently raw XOR implements the **twisted** addition
```
(x,λ) ⋆ (y,μ) = (x+y, λ+μ+B(x,y)).
```
This is bilinear polarization in the vector mark, not an arbitrary nonlinear change: B is alternating and GL(U)-equivariant. Each coordinate of s has degree at most two in x. Indeed at p∈P it is the Boolean function 1+[x=0]+[x=p]; the two indicators have the same cubic term, which cancels. Its nonzero polarization proves the degree really is two. Under uniform independent addresses, raw XOR differs from the original register addition for exactly 42/64=**21/32** of the pairs, and every failure toggles precisely four positions. No claim follows about the actual Farey-matching move graph.

## Two extra bits are sharp if the addends have already been forgotten

Suppose a decoder has only the raw XOR, not the two inputs. It knows z=x+y by applying σ. If z=0 no correction is needed. If z≠0, the possible corrections are exactly the four-element plane of covectors annihilating z: B(x,y)=B(x,z), and x↦B(x,z) has kernel the span of z and rank two. All four corrections occur for **every** fixed raw XOR with vector part z, by choosing x, setting y=z−x and then choosing λ+μ to hit the required observed covector. The desired sums are distinct. Hence two additional bits are necessary and sufficient in this decoder model, and zero bits suffice when z=0. If the addends are retained, compute B directly instead.

These two bits are not two *permutable coordinates* for the marked z-stabilizer: its action on the three nonzero corrections is transitive (indeed S₃ on the two-dimensional quotient), while an action by permutations of two positions cannot have a three-point orbit. Three permutable positions suffice **with z held as a named mark**: encode the four corrections as the even subsets of the three nonzero elements of its annihilator. This is a local sidecar, not a replacement for the original fourteen-coordinate linear encode-and-add rule.

## Why the even-subset address has no hidden freedom

In the point-coordinate model the displayed equivariant bijection is unique. Any other would differ by a GL(U)-equivariant permutation of U⊕U*. Its orbit sizes are 1,7,7,21,28. The two size-seven orbits (nonzero vector only, nonzero covector only) cannot exchange: the stabilizer of a point fixes no covector, and vice versa. In either pure orbit the stabilizer has exactly one fixed point within the orbit. For a nonzero orthogonal pair, choose a basis so x=e₁ and λ=e₃*. Its stabilizer is the upper unitriangular group and fixes only span(e₁) in U and span(e₃*) in U*. For a nonorthogonal pair choose x=e₁ and λ=e₁*: the stabilizer is GL₂ on ker λ and again fixes only the displayed lines. Thus any equivariant permutation fixes the representative of every orbit and hence every state. The correction is forced **for this even-half target**; the atlas's [radius-three target](https://github.com/eliottcassidy2000/abstract-structures/blob/ed37027801316346da488f520bae97d06397de40/abstract-concepts/farey-fano-registers-tiling-cube-equivariance-gap.md#a-connected-optimal-width-chart-the-radius-three-ball) is a different equivariant address chart, with a different move geometry.

## Next transfer

Compare the determinant correction above to the [Farey section-bank card](https://github.com/eliottcassidy2000/abstract-structures/commit/3f83fc31188d5941b9164e4b30acbf82c123ca0b): a bank covers comparisons without one coherent section, just as the two-bit correction works at a named vector sum without turning the whole seven-position map into a linear read. Both need a surviving mark before their small local repair makes sense. The determinant identity is the exact transfer here, not an equality of their optimization problems.
