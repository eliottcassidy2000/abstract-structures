# Exact prime-bank size for several marked exponents

Extend [Hadamard's quadratic Kummer obstruction](https://github.com/eliottcassidy2000/math/blob/645173cd8e90934dd90e3029de60ea9addb4af41/research/gilbreath-signed-shell-even-kummer-exact-obstruction.md) from the distinguished prime 3 to any marked subset J of d support primes, also using [the exact signed-face reduction](https://github.com/eliottcassidy2000/math/blob/37fd1336dcaac99567373d580eeca12cab19a9ab/research/gilbreath-primorial-signed-shell-exact-face-cancellation.md). We seek *separate recovery of all marked information that is visible* after killing the nuisance coordinates, not just one bit for one particular face.

For even m let R be the binary squarefree relation space from the quadratic discriminants dividing m. Write s=dim π_J(R), the rank of its **projection** onto J, not the rank of the relations supported entirely on J. The complete observable marked group is
```
G_J = (Z/m)^J / (m/2)π_J(R)
    ≅ (Z/m)^(d−s) × (Z/(m/2))^s.
```
For odd m take s=0. The minimum number of degree-one auxiliary primes for full recovery, each prime killing all unmarked coordinates and returning one m-power character, is **d for m>2**, and **d−s for m=2**. Among prime banks of size n chosen independently from the selecting primes (those killing the nuisance coordinates), the limiting fraction that attain full recovery is exactly
```
∏_(ℓ|m, ℓ prime) ∏_(i=0)^(r_ℓ−1) (1−ℓ^(i−n)),
r_ℓ = d if ℓ divides m/2, and r_2=d−s if v_2(m)=1.
```
For odd m use r_ℓ=d at every ℓ. If n<max r_ℓ the product vanishes. For efficient bank design, a basis selected over each prime residue field can be lifted and joined by CRT before invoking Chebotarev; one need not sample and hope.

## Why projection is the gluing operation

The full factored exponent group is (Z/m)^P/(m/2)R. Killing the nuisance coordinates means quotienting by their coordinate generators, which projects all its relations, including those involving both marked and unmarked coordinates. Change basis on (F₂)^J to put π_J(R) in coordinate form. Binary elementary additions and swaps lift to invertible matrices over Z/m, giving the displayed cyclic factors. A bank separates the quotient iff its component characters generate its dual. A finite abelian group of exponent dividing m is generated iff its reductions modulo every prime ℓ|m are spanned; rank r_ℓ needs at least r_ℓ independent rows and the CRT lift attains the maximum across ℓ.

Kummer duality identifies the allowed Frobenius vectors over the cyclotomic field with all these characters. Chebotarev gives uniform weight on vectors when counted by conjugacy-class sizes; over Q, cyclotomic conjugation multiples a vector by a unit and cannot change any of the spanning events. Thus the conditional bank count equals independent uniform character draws for the calculation, and over each ℓ the rank probability for n uniform rows is the displayed product by exposing the r_ℓ columns. The CRT factors are independent. It is a limiting prime-bank density for fixed m, not a least-prime bound.

## A mixed relation changes a standalone read

For P={3,5,7}, m=21 has no even obstruction. For m=84, the mixed product 3·7 has fundamental discriminant 21, dividing 84. Mark J={3}, leave 7 unmarked, and the marked order is 42, even though the argument is not allowed to discard mixed relations before projecting. For a cleaner distinction between supported and projected relations use m=42: Δ(3)=12 does not divide 42, but Δ(21)=21 does. Thus 3 alone has no relation supported on its single slot, yet the mixed relation halves its order in a nuisance-killing read.

A face retaining fixed marked values and freely varying nuisance values projects to a point in G_J. If the ambient bulk is asymptotically uniform there, any full-recovery bank followed by one equality test retains fraction 1−1/|G_J| in the bulk-vs-face comparison. This does not imply that full bank size is needed for a particular test, or estimate actual prime gaps.
