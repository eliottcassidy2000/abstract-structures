# What a detector can recover: phase, gain and the cost of filling a missing tail

Four transfers from the [December 31 release](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/history.md#december-31-2026). The results below about signals, finite polynomials and random reals are independent. Their applications take the specified statements of the respective manuscripts as hypotheses, without certifying their underlying geometric, physical or arithmetic constructions.

## 1. A single scalar stream recovers growth and all return periods

Let E be a normed space, R a surjective linear isometry, and assume

    X(s) = exp(a s) (F(s)+O(exp(−εs))),     a≥0, ε>0,
    F(s+D)=R F(s),   D>0,

where F is continuous on the whole real line, not identically zero, and X is locally bounded and measurable for s≥0. Define, for **any** fixed gain c>0,

    B(s)=exp(−cs)+∫₀ˢ exp(−c(s−t)) ||X(t)||² dt,       Z(s)=X(s)/sqrt(B(s)).

This is a causal scalar normalization of E-valued data. It needs neither the growth exponent nor the return time. Then for every η<min(ε,c+2a), η>0,

    exp(−2as) B(s)=G(s)+O(exp(−ηs)),
    Z(s)=P(s)+O(exp(−ηs)),
    G(s)=∫₀^∞ exp(−(c+2a)t) ||F(s−t)||² dt,      P=F/sqrt(G).

Indeed F has bounded periodic norm, so integrating the pointwise error and bounding the missing tail give the first formula. The last full period of the integral bounds G uniformly away from zero. Hence the second formula. The exact identities are

    (log G)'=||P||²−c−2a,
    a = (mean ||P||²−c)/2,
    F(s)/sqrt(G(0)) = P(s) exp(½∫₀ˢ (||P(t)||²−c−2a)dt).

The mean can be taken over arbitrarily long intervals by periodicity. Every return F(s+h)=Q F(s) with Q an isometry gives the same return for P. Conversely such a return of P makes log G(s+h)−log G(s) constant by differentiation; boundedness under repetition forces this constant to vanish. Thus **all** return pairs are preserved, not just a proposed period. The test survives zeros and sign changes. It does not undo arbitrary time-dependent gain.

## 2. One fixed sample clock, no prior period bound

Observe only X(s_j), s_j=√j, including j=0. In the integral for B use the last available sample until the next one; keep the exponential kernel exact. Write Z_j for the resulting normalized sample. Then Z_j−P(s_j)→0. Indeed F is uniformly continuous by the isometric return and compactness on two consecutive periods. On the latter half of [0,s_j] the mesh is O(1/s_j), so the rescaled integrand error tends uniformly to zero, while the first half costs exponentially little. For Lipschitz F the normalized sample error is O(1/s_j) for j≥1. Thus

    (J^(-1) Σ_{j=1}^J ||Z_j||² − c)/2 → a,

with O(J^(−1/2)) error for Lipschitz F. For a Lipschitz periodic function f compare Σ f(√j) with ∫₀ᴶ f(√x)dx: the error is O(√J) by summing the mesh increments. In the integral substitute t=√x and integrate 2t(f(t)−mean f) by parts using a bounded primitive. Continuous periodic f follow by uniform approximation.

For real scalar F and R=1, fix any h≥0 and compare Z_j to the sample nearest s_j+h. The mean squared difference tends to the period mean of |P(s+h)−P(s)|², zero precisely for true periods of F. This uses continuity, not a cutoff for distinguishing a very small nonzero difference. Once one period is known the asymptotic P can be read along samples approaching each phase in successive periods, and the integral formula recovers F up to positive scale.

For a rotation R in SO(3) acting strongly continuously and isometrically on E, the analogous mean of ||Z_{nearest}−Q Z_j||² is zero exactly for the return pair (h,Q), **without** assuming Q commutes with R. Write R_s for a one-parameter rotation with R_D=R. Then R_{−s} F(s) is D-periodic. The difference function is a continuous function on the compact closure of the two clock phases (s mod D, R_s). The samples equidistribute there: for each nonconstant restricted character exp(iωs), ω≠0, the same sum-integral proof gives mean O_ω(J^(−1/2)); approximate uniformly by characters. Haar measure has full support. Thus a nonnegative continuous difference with zero mean vanishes at every clock phase, exactly the claimed identity. This keeps a **single** rotation across all samples; fitting a different alignment at each time would lose that constraint.

Applications:

* [Vacuum collapse V, emitter expansion](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Vacuum-gravitational-collapse-V-Stable-attractors-and-curvature-growth-in-vacuum-collapse-December-30-2026/build/main.tex#L228-L256): put s=−log ρ and absorb A and B into the continuous periodic profile A F(B−s). The scalar mean recovers ν at the stated sample rate; all its echo periods survive. This assumes remaining proper or affine time is available. Unlike the [opposite-sign alarm](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Vacuum-gravitational-collapse-V-Stable-attractors-and-curvature-growth-in-vacuum-collapse-December-30-2026/build/main.tex#L296-L343), this result does not tolerate arbitrary bounded gain or clock distortion.
* [Navier–Stokes V, pose and tracking](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-V-Returning-profiles-and-control-across-viscosities-December-28-2026/build/main.tex#L231-L265): take the actual centered, rescaled velocity in L⁴, a=0, in viscosity-one units, at the stated clock. Its limiting pose has an SO(3) return (conjugate the closing rotation for another pose). The detector recovers the full lag/rotation relation in the limiting sense above. No Lipschitz rate for the pose is needed. This presupposes the event time and site, not a method for locating blowup.

## 3. A sharp obstruction for an ensemble probability

[Newtonian IV, survival](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/build/main.tex#L196-L212) posits a Martin-Löf random survival probability Ω for six equal masses with standard Gaussian data at time one. [Its finite windows](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/build/main.tex#L1081-L1116) and [Newtonian V's limiting finite histories](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Newtonian-explosions-and-superlinear-escape-in-the-semiclassical-limit-December-29-2026/build/main.tex#L6130-L6169) have uniformly computable probabilities under the stated effectiveness and null-face conditions. This contrasts with recovering a periodic amplitude by a sample mean.

Let a uniformly effective procedure on input j output a rational guess Q_j or fail to halt. It may use fair coins and the stipulated computable finite-experiment laws. More generally it suffices that its output has a uniformly lower semicomputable subprobability mass function. Put p_j=Pr(|Q_j−Ω|<2^(−j)), counting nontermination as failure. Then

    Σ_{j≥1} (2^j/j²) p_j < ∞.

Indeed replace Ω by a variable x in [0,1]. The sum is a lower semicomputable function (open intervals with enumerable nonnegative weights) of integral ≤2 Σ j^(−2)<4. Its superlevel sets at 2^(k+2) form a Martin-Löf test by Markov's inequality. The claim follows from randomness. This also relativizes to the same oracle as the randomness assertion.

In particular, **a deterministic computable guess can be this accurate at only finitely many precisions**, even if one allows sporadic successes rather than a uniform guarantee. Randomization gives p_j=o(j² 2^(−j)); the exponent is sharp by guessing a random dyadic midpoint. If j is accompanied by b_j arbitrary advice bits of computable length, sum the success probabilities over all bit strings and divide by 2^b_j. The same test shows that achieving a fixed positive success probability at all large j requires b_j≥j−2 log₂ j−O(1) eventually. This is about estimating the ensemble probability, not predicting the fate of a particular launch. No effectiveness of an unbounded physical detector or finite-ℏ convergence rate is assumed.

## 4. Why an arithmetic phase threshold is a different resource

[ATC XX, phase sums](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L5358-L5410) exposes a finite list of pairwise ratios. Here a nonnegative return kernel tests coherent phases at only r+1 consecutive reads, sharply; an exact polynomial of those reads is a different operation. See the [reciprocal upper bound](https://github.com/eliottcassidy2000/each-problem/commit/f35001e74acb288bf8d0d7362699d2cb50c119ff) and [complex obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5cdb6dc48fe0ee5eb71c0073f177ef57c025c5c6). The common distinction is between having access to a limiting function, recognizing its returns and compiling an exact finite test. The first two sections do not supply a finite decision rule for an unknown period; the third rules out even frequent high-accuracy effective estimates for the specified ensemble. None identifies the underlying differential equations with one another.
