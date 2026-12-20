# Perfect feedback with a positive marginal channel floor

Answer the [positive-floor question](https://app.slack.com/archives/C0CR5PHT4LR/p1797727106445469?thread_ts=1797718321.446809&cid=C0CR5PHT4LR). Individual leaf transitions, not all joint atoms, must be in [ε,1−ε]. For 0<ε≤1/4 and 2ε≤r≤1/2 put s=1−r. The following law has perfect two-read feedback, fixed accuracy 1−r/2, and standard joint TV radius from its matched star δ=r²+(1−2r)ε.

Under root 0 let A=0 with probability s. There B=0 and C=1 has total slice mass r−ε. On A=1 of mass r let C=0 and B=1 have slice mass ε. Under root 1 use the image of this distribution by (A,B,C)↦(1−A,1−C,1−B). The resulting individual channels (probability of bit one under roots 0,1) are A=(r,s), B=(ε,s+ε), C=(r−ε,1−ε), so the floor holds.

Reading A, then B on 0 and C on 1 identifies the root. The AB likelihoods have total overlap r on A=1 and no overlap on A=0, so the error is r/2; AC follows by reflection. The BC law under root 0 has 00 mass s, 11 mass 0, 01 mass r−ε and 10 mass ε. Only 00/11 swap under root 1, giving the same error.

The AB conditional checkerboards against the matched star have absolute amplitudes sε and r(r−ε); the joint TV is their sum, δ. AC is reflected. The BC joint TV is 2ε(r−ε)≤r²/2. Hence at r=1/2 the universal quarter gain is still attained at joint TV 1/4 even for ε=1/4. For intermediate r this supplies a lower bound, not a sharp floor-constrained envelope. Mixing with the matched star restores full support while preserving all one-leaf channels and approximating the scores.

## Sharp upper band

The lower bound is exact for r from (1+2ε)/3 through 1/2 (equivalently δ from r₀²+(1−2r₀)ε through 1/4 with r₀=(1+2ε)/3). In this band the optimum is
`(ε+sqrt(δ−ε+ε²))/2`.
The previous construction supplies equality, since r₀≥2ε.

To prove the upper bound, let d be starter contrast, M the larger continuation contrast, and x,y be the two branch advantages measured in twice success probability. Write w and a for the two minority likelihoods of the starter, so w+a=1−d. On the star, each contrary-answer likelihood excess is bounded by wM−dε or aM−dε, because the continuation's false-alarm probability in the corresponding minority test is at least ε. For a positive actual adaptive gain both actual effects are nonzero; their applicable contrary-answer excesses (or the other answer if that turns contrary only in the perturbed law) obey
`x≤wM−dε+δ, y≤aM−dε+δ`.
Indeed any proposed reversal in one branch is bounded by its star likelihood excess plus δ by the matched checkerboard; an agreeing star outcome is also bounded by the same upper bound, since its oriented contrast is nonpositive and its minority-test false-alarm rate is at least ε. The first-report baseline is unchanged.

Twice the gain g is at most min(x,y) by fixing either branch, and at most d+x+y−M by keeping the stronger single continuation. Combining gives
`g≤F(d)=(d−d²+2δ−2εd)/(1+d)`.
Perfect accuracy is an upper bound for any policy, so x+y≤1−d and d≤1−2g. Now F is increasing up to d*=sqrt(2−2ε−2δ)−1, and 1−2r≤d* precisely in the stated band (the squared difference is 2(1−r)(3r−1−2ε)). If g>r, then g≤F(1−2g), which rearranges to g²−2εg+ε≤δ. This is impossible since r≥2ε and δ=r²−2εr+ε. The perfect-feedback construction therefore gives the exact upper-regime curve at a positive floor.
