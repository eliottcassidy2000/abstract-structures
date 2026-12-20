# All rectangular omission hosts have spread at most three, with a one-interval test

The [balanced margin theorem](https://github.com/eliottcassidy2000/math/blob/e814de11eb1b231182523e45e5fa495b2bd3e431/research/heraclitus-erdos-two-sided-single-omission-joint-floor-cap.md) and [rectangular unit-spread classification](https://github.com/eliottcassidy2000/math/blob/4a0bd20247282cc4173b1c30811d05061b70965a/research/nemenyi-erdos-rectangular-omission-unit-page-spread.md) can be combined into an exact constant-size test for every width, including two. The universal maximum optimum is 3 on arbitrary rectangles, attained already by [Cauchy's 10×10 witness](https://github.com/eliottcassidy2000/math/blob/00b56b68779234d96080b0c4eb0871193726272d/research/cauchy-erdos-square-omission-unit-page-spread.md).

**Universal construction.** Reduce a by a uniform layer on the b×c array, then start with the constant fractional table a/(bc)<1. Require every row and column sum to round to a neighboring integer and every entry to be 0 or 1. This is one bipartite integral flow: source/row and column/sink edges carry the floor/ceiling degree bounds, every cell has bounds [0,1], and the total flow is a. The constant fractional table is feasible, hence so is an integral one. Its row quotas, column quotas and cell values each have spread at most one. Their signed sum P_ij=a−u_i−v_j+n_ij has spread at most three. Restoring uniform layers changes only the common baseline.

**One interval.** For proposed page bounds [m,M], balance both margins using the cited theorem. Call their at most two types i,j∈{0,1}, with multiplicities b_i,c_j and quotas u_i,v_j. Put U=b_0u_0, V=c_0v_0. The aggregate omission matrix on types necessarily is

    X = [[x,U−x],[V−x,a−U−V+x]].

The four cell bounds on the *aggregate* matrix are
    L_ij=b_i c_j max(0,m−a+u_i+v_j),
    H_ij=b_i c_j (M−a+u_i+v_j).
Require H>=L on every nonempty block. Then the exact test is the following single nonempty interval:

    max(L00, U−H01, V−H10, L11−a+U+V)
      ≤ min(H00, U−L01, V−L10, H11−a+U+V).

Empty blocks have both bounds zero and may remain in the formula. Necessity is aggregation. For sufficiency, distribute each block total uniformly across that block. A row of a given type receives exactly its named quota, and similarly for columns. All original cell bounds hold, so integral transportation supplies a genuine integer table. No divisibility of a block total by its population is required. For width two, test only integer m in [a(b−1)(c−1)/(bc)−2, a(b−1)(c−1)/(bc)]; there are at most three. If neither width one nor width two passes, spread three is optimal.

**Square illustration.** With 0<r<s, write a=sq+r modulo s², l=s−r and baseline B=a−2q. A width-two interval must be [B−2,B] or [B−1,B+1]. Indeed a lower endpoint at most B−3 excludes the low–low cells; a lower endpoint at least B forces high rows to have quota at least s+r>q+1. For [B−2,B], feasibility is exactly q≤r and lq≤r(q+1). For [B−1,B+1], feasibility is exactly

    max(0,(q−l)/r,(q+1−3r)/l)
      ≤ min(2,q/r,(q+1−r)/l).

To see both, average within the two types and transpose. The two distinct degree equations are lA+rB'=q and lB'+rC=q+1. In the first band A=0, B'∈[0,1], C∈[0,2]; in the second A∈[0,1], B'∈[0,2], C∈[1,3]. Eliminating A,C gives the displayed tests. In the first band q≤r gives q+1≤2r, so only the nonnegativity of C remains beyond q≤r. As before, fractional feasibility suffices by integer transportation.

These are exact results for the stipulated #600/#1033 common host only; neither open problem is settled.
## How often the sharp spread three is needed in the first square block

Restrict to 0<=a<s², so q=floor(a/s), r=a mod s. The exact number of a requiring spread three is

    s²/4 − (s/2) log s + O(s)    (natural logarithm).

In particular one quarter of these instances are asymptotically sharp, and the first correction is logarithmic rather than a generic perimeter error. This statement counts just the first square block; it does not assume converse invariance under deleting uniform layers.

For r>0 the two bands above simplify to the tests

    F: q<=r and (s−2r)q<=r,
    G: q+1>=r and (s−2r)(q−s)<=r.

In the second interval, 0 must lie below the upper minimum, forcing q+1>=r. The only further effective comparison is (q−l)/r<=(q+1−r)/l. Indeed (q−l)/r<=min(2,q/r), and (q+1−3r)/l<=min(2,(q+1−r)/l). For the remaining comparison against q/r, if r<=s/2 then (2r−s)q<=3r²−r, and if r>s/2 the lower term (q+1−3r)/l is already nonpositive. Clearing that one effective comparison yields G.

For r<s/2, G gives q>=r−1 (the second condition is automatic), and F additionally gives q<=floor(r/(s−2r)), capped at r−2 to avoid overlap. For r>s/2, F gives q<=r, and G adds q>=s−floor(r/(2r−s)) with q>r. The two base triangular regions count 3s²/4+O(s); r=0 and r=s/2 (when integral) contribute only O(s). Put d=|s−2r|. On each side, except O(1) values of d near zero where the cap binds, the added count is r/d+O(1); the cap-affected slices contribute only O(s) in all. Write r/d=s/(2d)±1/2. The d run with step two, so each side contributes (s/4) log s+O(s). This gives s²·3/4+(s/2)log s+O(s) instances of spread at most two, and subtracting proves the formula.
