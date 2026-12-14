# Palindromic prime-wheel counts and the fixed prime-3 anchor

The [folded-residue palindrome obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/3992fdf3d5a5a8ff63ea1a89b0ae07ac42b99133/abstract-concepts/gilbreath-folded-residue-progression-obstruction.md) concerns a free starting residue. The [fixed-anchor shear examples](https://github.com/eliottcassidy2000/math/blob/c9c31c3f199a378792a555faa5496e970a28820f/research/fermat_gilbreath_wheel_shear_sharp_anchor_residue_count_20261214.md) do not require palindrome symmetry. Here the two constraints are separated exactly.

## Free start: count the raw shapes, not choices of starting residue

Let q be odd prime and k=floor(n/2) for a palindromic row of n half-gaps. Write A_j for the cumulative half-offsets and μ=A_n/2 in F_q. The centered points z_j=A_j−μ come in pairs (z,−z). For n=2k there are k freely chosen left-half centered points plus a forced central zero. For n=2k+1 there are k+1 freely chosen left-half centered points and no forced zero. These are bijections on the raw palindromic gap residue words: the leftmost centered point recovers μ as −z_0, and adding μ reconstructs every offset by reflection.

Let b=(q−1)/2. Wheel failure means that the left samples hit every nonzero sign pair and also zero if it is not forced. Hence the **number of failing shapes** is
```
even n=2k:      Σ_{j=0}^b (−1)^j binom(b,j)(q−2j)^k ;
odd  n=2k+1:    Σ_{j=0}^b (−1)^j binom(b,j)[(q−2j)^(k+1)−(q−2j−1)^(k+1)].
```
These are weighted coupon-cover formulas, not independence assumptions about consecutive prime gaps. Subtract from q^k or q^(k+1) for the admissible shape count. For q=3 the even admissible count is exactly one (all gaps zero mod 3); for odd width it is 1+2^(k+1). A zero central gap in the odd case forces all gaps to vanish mod 3 if the shape is admissible, because then the central pair already visits the fixed class.

## Start fixed at prime 3: exactly two residue shapes

For any length n≥2, suppose the first site is the actual prime 3 and no later site is divisible by 3. Since 2 is a unit mod 3, this says A_0=0 and A_j≠0 mod 3 for all j>0. In a palindrome the reflection A↦A_n−A sends 0 to the nonzero residue r=A_n. Therefore r occurs only at the last site; any internal occurrence would reflect to a later zero. Every internal offset must then be the remaining residue −r. This is equivalent to the half-gap word
```
                     (u,0,...,0,u) mod 3,    u∈{1,2}.
```
Both shapes pass exactly this *marked* mod-3 screen. It is not the unmarked full wheel, which would reject them because prime 3 is deliberately present. For n≥3, a uniform shear can pass the marked screen precisely if all original interior half-gaps are equal modulo 3 and differ from the common ends; the interior residue forces the unique shift modulo 3. A positive lift compatible with the other primes need not exist on a given fold window.

There is a direct consequence for the exact prime-3 apex: a block of consecutive primes starting at 3 cannot have palindromic gaps at any width n≥3. The first two half-gaps, from 3 to 5 and 5 to 7, are both 1, while the second gap would be an interior gap forced to vanish mod 3. Width two is the exceptional palindrome (1,1). Thus literal palindromic-repair constructions may model translated packets but cannot be the raw anchored prefix. This does not exclude non-palindromic rows with equal edge readings, nor does it settle Gilbreath.
