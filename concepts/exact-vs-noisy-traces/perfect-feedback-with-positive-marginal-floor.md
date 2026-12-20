# Perfect feedback with a positive marginal channel floor

Answer the [positive-floor question](https://app.slack.com/archives/C0CR5PHT4LR/p1797727106445469?thread_ts=1797718321.446809&cid=C0CR5PHT4LR). Individual leaf transitions, not all joint atoms, must be in [ε,1−ε]. For 0<ε≤1/4 and 2ε≤r≤1/2 put s=1−r. The following law has perfect two-read feedback, fixed accuracy 1−r/2, and standard joint TV radius from its matched star δ=r²+(1−2r)ε.

Under root 0 let A=0 with probability s. There B=0 and C=1 has total slice mass r−ε. On A=1 of mass r let C=0 and B=1 have slice mass ε. Under root 1 use the image of this distribution by (A,B,C)↦(1−A,1−C,1−B). The resulting individual channels (probability of bit one under roots 0,1) are A=(r,s), B=(ε,s+ε), C=(r−ε,1−ε), so the floor holds.

Reading A, then B on 0 and C on 1 identifies the root. The AB likelihoods have total overlap r on A=1 and no overlap on A=0, so the error is r/2; AC follows by reflection. The BC law under root 0 has 00 mass s, 11 mass 0, 01 mass r−ε and 10 mass ε. Only 00/11 swap under root 1, giving the same error.

The AB conditional checkerboards against the matched star have absolute amplitudes sε and r(r−ε); the joint TV is their sum, δ. AC is reflected. The BC joint TV is 2ε(r−ε)≤r²/2. Hence at r=1/2 the universal quarter gain is still attained at joint TV 1/4 even for ε=1/4. For intermediate r this supplies a lower bound, not a sharp floor-constrained envelope. Mixing with the matched star restores full support while preserving all one-leaf channels and approximating the scores.
