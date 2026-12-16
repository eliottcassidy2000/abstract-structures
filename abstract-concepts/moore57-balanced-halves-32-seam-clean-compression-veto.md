# At least 34 mixed seams for every balanced half-fiber system

Start with the [even clean-compression obstruction](moore57-balanced-half-fibers-exclude-both-29-profiles.md), the [clean-anchor inequality 9t≤8E](https://github.com/eliottcassidy2000/math/blob/40dab519d28990ddb9e72a314da0c12e98d666ae/research/moore57-clean-anchor-forbids-isolated-defect-cycles.md), the [star bound d(t−1)≥56](https://github.com/eliottcassidy2000/math/blob/bf9f7c51663c0c8faa7ff72e69d99ac1a5927e7c/research/moore57-approximate-block-systems-29-broken-matchings.md), and the [separate all-affected bound of 34](https://github.com/eliottcassidy2000/math/blob/f315e11a62891b63449f4f241d2b00bb066c8c45/research/moore57-balanced-half-fibers-at-least-thirty-one-mixed.md). The result is conditional on a degree-57 Moore graph. A seam is clean if its matching preserves or swaps the two prescribed 28-site halves, and mixed otherwise.

**New clean-anchor result:** if at least one branch is clean (touches no mixed seam), then at least 33 seams must be mixed. Together with the separate all-affected bound this gives a global lower bound of 33 for balanced half-fibers. In particular a 32-seam candidate cannot be saved by retaining arbitrary, independently assigned 28|28 splits.

## Reduce to sixteen affected branches

Write t for affected branches, m=57−t for clean branches, E for the number of mixed seams. Every affected branch has d(t−1)≥56. With a clean branch, 9t≤8E. At E≤32 the possible t values from these inequalities, also enforcing d≤t−1, are 9,15,16,20,21. The census is a one-line loop over 1≤t≤56. For the stated budgets at least one vertex has the minimum allowed degree d=7,4,4,3,3 respectively, since t(d+1)>64.

Here is the odd-degree refinement of the star inequality. Test a star with a perpendicular vector and write the resulting d vectors on its neighboring marked lines as v_j. At any clean branch they arrive in the same line and sum to zero, so their lengths partition into two groups with the same sum. Cauchy–Schwarz on the two groups gives

    (sum ||v_j||)^2 / sum ||v_j||² ≤ 4 floor(d²/4)/d.

Zero entries can be allocated to either group. In the original squared clean-boundary identity each pair cross term is bounded by t−1 times the product of lengths. It follows that m≤(t−1)(4 floor(d²/4)/d−1). This rules out t=9,20,21 by comparing respectively 48>8·(6−1/7), 37>19·5/3, and 36>20·5/3. At t=15, d=4 and 42=3×14 give the tight even clean-compression obstruction in the earlier atlas, which is local to a degree-four equality star and applies even if other affected degrees are larger. Thus only t=16 remains. Necessarily E=32 and all its affected degrees are four.

## Forty-one clean lines force a saturated pair, then mod 2 kills it

At an affected branch j, let a₁,…,a₄ be its mixed neighbors. For each of the 41 clean branches i record four signs ε_ik indicating how the matching from a_k to i transports the chosen half-word. Form the 41×4 matrix E₀ of signs. Every pair of its columns has inner product of absolute value at most 15: in the complete route sum between the two marked neighboring branches the contributions through clean i are exactly these sign products, and the remaining 15 normalized correlations are bounded by one.

Every three columns are independent (Gram diagonal 41, row sums off diagonal at most 30). But the projected clean-boundary equation for the star forces a nonzero real linear dependence of the four columns, obtained by applying the adjoint to any test vector witnessing nonzero leakage. Thus the rank is three and all coefficients in this dependence are nonzero. Flip column signs to make their coefficients positive. Each row partitions those four positive weights into equal sums. A 1|3 equal split would be their only split (up to reversal), contradicting rank three. There are just three 2|2 splits, so all three must occur; their equations force the four weights equal.

For a split type occurring f times, the two column pairs grouped together by that split have correlation 2f−41 (both separate in the other two types). Thus every type occurs at least 13 times. Their counts sum to 41, so some type occurs exactly 13 times, giving a column pair of correlation −15. The other 15 correlations in that route bank must all equal +1. This means that the pair a,b has a clean direct link and that all its routes through affected intermediate branches carry the same sign as the direct link.

Orient s_a,s_b so the direct matching preserves the sign words, and place w=(s_a,−s_b) on these two branches. Then z=(M+I)w is supported just on the clean branches. On their marked lines it has coefficients 0 or ±2: exactly 28 are nonzero, since 28 of the 41 clean route signs are negative and 13 are positive. The exact Moore identity gives Mz=56w. Hence the clean compression, with zero diagonal and off-diagonal signs, kills z/2. But mod 2 this matrix is J+I on 41 coordinates, whose entire kernel consists of constant words. The binary reduction of z/2 has weight 28, neither zero nor 41. Contradiction.

The key extra information over an energy bound is the **support** of the would-be clean null vector, not merely its norm or the parity of the clean dimension. This is a restriction on approximate block constructions, not a solution of degree 57.

## Stronger uniform consequence: at least 34, even after rechoosing every split

The clean-kernel obstruction actually bounds the clean route correlation for **every pair of affected branches**, without assuming a tight star. Let there be t affected and m=57−t clean branches. For a pair a,b of affected branches, let C_ab be the sum of the normalized correlations of its routes via clean branches; it is an integer of parity m. The direct and other affected routes number t−1, so |C_ab|≤t−1. If equality holds, orient the words so every omitted route preserves the sign and the clean sum is −(t−1). Set w=s_a−s_b on the two marked lines. Then z=(M+I)w is supported on clean lines and Mz=56w, as before. The reduction of z/2 has exactly (m+t−1)/2=28 ones, since those are the negative clean routes. If m>28, it is neither zero nor constant and cannot lie in the kernel of J+I. If m=28, J+I is invertible. For m<28 equality is already impossible. Since m and t−1 have the same parity, the uniform bound is

    |C_ab| ≤ t−3.

For t≥30 this is automatic from |C_ab|≤m; its force is at smaller t. In the squared clean-boundary star proof the relevant v_a and v_b are scalar multiples of their marked sign words, so its cross-term bound now uses t−3, not t−1. Retaining the odd-degree estimate gives the stronger necessary inequality

    57−t ≤ (t−3)·(4 floor(d²/4)/d − 1)

at every affected vertex of broken degree d. Combine it with 9t≤8E and the degree sum 2E. An exact integer replay of the resulting clean-anchor bound is:

```js
const hits=[];
for(let t=2;t<57;t++)for(let E=1;E<=34;E++){
 if(9*t>8*E)continue;
 let d=2;
 while(d<t && (57-t)*d>(t-3)*(4*Math.floor(d*d/4)-d))d++;
 if(d<=t-1&&t*d<=2*E)hits.push([E,t,d]);
}
if(JSON.stringify(hits)!==JSON.stringify([[34,17,4],[34,30,2]]))
 throw Error("strengthened half-fiber envelope");
```

Thus the clean case also has **at least 34 mixed matchings**. At exactly 34, a clean system can only have t=17 (necessarily 4-regular support) or t=30. The [later all-affected trace result](https://github.com/eliottcassidy2000/math/blob/bf248a5ddc07e057307e45f54a40d0fceacb4072/research/moore57-balanced-halves-no-clean-branch-at-least-35.md) puts the no-clean case at 35, so the global floor is now 34. In each statement the graph is hypothetical and the restriction is on marked half-fibers.

## Exactly 34 leaves only the 17-affected case

The t=30 row of the integer envelope is impossible too. The clean-anchor proof shows that each degree-two affected vertex must have a higher-degree neighbor, and that when two degree-two vertices are adjacent their other neighbor must be the same higher-degree vertex. Let U be the number of degree-two vertices. Each such vertex uses at least one incidence at a higher-degree vertex, giving 3U≤2E=68 and U≤22. On the other hand there are only eight units of degree above the minimum two, so at most eight of the 30 vertices have higher degree, and U≥22. Thus there are exactly 22 low vertices and eight degree-three vertices.

Let b count edges between higher-degree vertices. The latter have 24 incidences; they use at least 22 toward low vertices, so b is 0 or 1. Subtraction leaves 10+b low–low edges, necessarily a matching. Each of these edges and its two endpoints attaches to one common degree-three vertex. A degree-three vertex can host at most one such pair, so there can be at most eight low–low edges, a contradiction. Therefore **if the 34 floor is attained, there are exactly 17 affected branches and their broken-support graph is 4-regular**. That case is not decided here.
