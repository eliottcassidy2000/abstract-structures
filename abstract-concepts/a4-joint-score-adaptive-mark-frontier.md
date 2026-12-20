# Retain both A4 scores without a full typical scan

**Sharp mark-first frontier under independent counts.** The [exact joint query budget](a4-surface-joint-likelihood-local-budget.md) usually requires touching F faces. If the requirement is instead to keep the entire Euler score and a fixed fraction of the orientation score's squared information, bounded average cost suffices. The frontier proved here concerns adaptive stopping of the mark bit, not arbitrary binary encodings.

Write M=1 for one fixed color, so P(M=1)=2/3. Under independent counts define orientation score H=∏h(z), with h=-1/2 when M=1 and h=1 otherwise. The Euler score is J=∏j(z), with j=0 at marked faces and j=-1,3 otherwise. Then E H=E J=0, E H²=2^-F, and the two scores are orthogonal. For a transcript T the retained orientation information is E[(E[H|T])²]/E H², the ratio of local Fisher information at the product reference.

Read distinct mark bits and let S_t be unmarked minus marked after t reads. For any integer a≥1 stop when S_t hits -a, or after F reads. An early stop includes a mark, so J=0 is known exactly. On completion, if the tape is all unmarked, refine all F counts as usual to recover J; otherwise it is zero. Thus J is recovered on *every input*.

Early stopping before all faces are seen makes E[H|T]=0, because any untouched h has mean zero. On completion H is known. Consequently the retained fraction is the completion probability under the squared-score tilted law with density H²/E H². That tilt changes the mark coin from 2/3 to 1/3: S goes from down-drift 1/3 to up-drift 1/3. Gambler's ruin gives limiting completion probability 1-2^-a. Under the original law the mean hitting time of -a is 3a (first-step recurrence, or the drift identity and exponential hitting-time tail). The extra all-unmarked refinement costs F3^-F. So the limiting points are (3a,1-2^-a).

## Optimality for adaptive mark stopping

Let τ≤F be the number of mark reads, with optional randomization independent of the tape. Compare any scheme using bounded expected cost C. Its probability of completing under the ordinary law is at most C/F. On the event E={τ<F} the tilted probability is E_P[2^(Sτ); E], since each up-step doubles and each down-step halves the density. Wald gives E_P Sτ=-E_P τ/3. Moreover E_P[S_F;τ=F]≤E_P(S_F)_+=o(1) by the negative drift and Chernoff's elementary exponential bound. Hence E_P[Sτ;E]≥-C/3-o(1). Apply Jensen to the increasing convex piecewise-linear interpolation of 2^s on integers, conditional on E, and use P(E)→1. The tilted early-stop probability is bounded below in the limit by the interpolation at -C/3. This proves the upper frontier given by linear interpolation between the displayed points. The bound also holds if an all-unmarked early stop is allowed; for exact J recovery that branch needs further work.

**For the sharp interpolation with exact J take C≥3**: the adjacent positive integer thresholds attain every point by public randomization. Costs below 3 with exact J recovery are not identified by this lower bound alone.

For instance three average mark reads retain 1/2 of the orientation score and all Euler information, with no change to the leading Euler testing scale. The physical exact-recovery lower bound F is not a lower bound for keeping a fixed score fraction. This is a calculation in the finite palette model, not a bound on primes.
