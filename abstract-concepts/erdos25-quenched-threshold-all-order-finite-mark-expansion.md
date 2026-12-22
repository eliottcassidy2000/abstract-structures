# All-order quenched threshold probabilities from finitely many named marks

**Fixed-law theorem, under the same assumptions as [Cauchy's rare-jump tangent](https://github.com/eliottcassidy2000/math/blob/d537e05f5d4e09f968babacd84540e09a44bde87/research/cauchy-erdos25-fixed-law-rare-jump-path-measure.md).** The higher-order tail coefficients detect actual union overlap, beyond the [anonymous compound-Poisson jump law](https://github.com/eliottcassidy2000/math/blob/6efdb5c91c5dc29f4c2e257a8c69352a4866c6ef/research/nemenyi-erdos25-rare-mark-cumulants-compensated-poisson-limit.md). Not an arithmetic proof of #25.

Let C be the finite-original-hit carrier, H(x) the finite set of named original hits there, d the extra multiplicity, m=integral_C d<infinity, and a_q=integral_C d 1[q in H]. Assume sum a_q²<infinity, not necessarily summability of a_q. Put

    G_p = integral_C ((1-(1-p)^d)/p) 1[H contains no retained mark],
    U(S)=integral_C d 1[H intersects S],
    L(p)=U({q: U_q<=p}).

The U_q are independent uniform marks. By dominated convergence the deterministic soft-response error

    e(p)=integral_C (d-(1-(1-p)^d)/p)

tends to zero, and always L(p)<=m-G_p<=L(p)+e(p).

## The theorem

Fix integer k>=1 and threshold z>0 such that z is not a union mass U(S) for any S with |S|<=k. Then there is a **finite deterministic mark bank** F such that

    Pr(m-G_p>z) =
       sum_{S subset F} 1[U(S)>z] p^|S| (1-p)^(|F|-|S|) + o(p^k).

In particular the full expansion through p^k is exactly a finite polynomial. For z outside the countable set of all finite union masses, this works for every k, so there is a consistent formal expansion of all finite orders, with each coefficient a finite named-union computation; convergence of the resulting infinite series is not asserted.

The first term is the single-mark count of Cauchy's theorem. At second order, if z avoids one- and two-mark masses,

    coefficient p² =
    sum_{unordered pairs {i,j}} (1[U({i,j})>z]-1[a_i>z]-1[a_j>z]).

Only finitely many summands are nonzero. Thus two laws with identical individual masses but distinct union masses may have different second tail coefficients. Example: two marks of mass 1/2 each, d=1 and m=1. In one law carriers coincide, in another they are disjoint. At threshold 3/4 the first law never crosses; the second crosses precisely when both marks are retained, with probability p². Their one-jump intensity is identical.

## Why finite localization is valid at arbitrary order

The set of masses U(S) with |S|<=k is compact: adjoin an empty symbol to the countable mark space and let indices escaping to infinity converge to that symbol, whose mass is zero. Because a_q→0, changing one coordinate of a k-tuple changes U by at most the mass of the removed and added marks, so the union-mass map on the k-fold compactification is continuous. Its image is exactly the stated set; therefore the threshold gap

    delta=min_{|S|<=k} |U(S)-z|

is strictly positive.

The new ingredient beyond L² tail variance is an arbitrarily high-power bound for the tail union. For a fixed finite cutoff F put A=sup_{q outside F} a_q and S2=sum_{q outside F} a_q². If A=0 the tail vanishes. Otherwise let L_tail(p) be its union mass. Its mean tends to zero by dominated convergence, since each point has finite H.

For a finite truncation expose the independent Bernoulli(p) marks in order. The Doob martingale increment is (X_q-p)c_q, where X_q is that mark's retention bit and c_q is predictable, in [0,a_q]: monotonicity and the bounded difference a_q of union mass give this directly. For lambda>0,

    E exp(lambda (X_q-p)c_q | past)
      <= exp(p (exp(lambda c_q)-1-lambda c_q))
      <= exp(p a_q²/A² (exp(lambda A)-1-lambda A)).

The last inequality follows termwise from the exponential series, since every term has degree >=2 and c_q<=a_q<=A. Iteration gives the mgf bound with S2. Passing through growing finite truncations uses bounded convergence, since 0<=L_tail<=m. Take lambda=log(1/p)/A. For any fixed t>0 and sufficiently small p so that E L_tail<t/2, Markov gives

    Pr(L_tail>t) <= exp(S2/A²) p^(t/(2A)).

No sum a_q or rate of mean convergence is needed. Choose F so large that A<delta/(4(k+1)). With t=delta/2 this tail error is o(p^k). Also eventually e(p)<delta/2. On the event of at most k retained marks in F, their known union mass has gap at least delta. Except for tail error the strict threshold classification is therefore identical to the finite-bank event (use a strict cutoff or t=delta/3 and e(p)<delta/3). More explicitly, one may choose A<delta/(6(k+1)) and t=delta/3 so the combined error is strictly less than delta. The event of >k retained marks in F has probability O_F(p^(k+1)). Adding errors proves the theorem.

The coefficient of p^j in the finite polynomial can be written as sum over j-element subsets J of F of the Boolean difference sum_{S subset J} (-1)^(j-|S|)1[U(S)>z]. For j<=k this difference vanishes whenever J contains any sufficiently small mark a_q<delta: adding it to a set of <=k-1 other marks cannot cross z. Thus each coefficient is a finite global sum independent of the cutoff.

## Three archival transfers

- [June S620 cauldron two-block adversarial schedules](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/cauldron-two-block-adversarial-schedules-s620.md): equal marginal frequency need not give equal first useful combined hit. The p² coefficient reads the named two-mark union instead of the one-mark histogram.
- [June S573 clock-blocker bounds and open-gap lifts](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-clock-blocker-bounds-open-gap-lifts-s573.md): retain the exact gap before pruning the infinite remainder. Here compactness of k-union masses certifies that gap, and the finite cutoff is justified rather than assumed.
- [S506 H as two loneliness meters](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/h-as-loneliness-meter-s506.md): the scalar mean alone forgets which named carrier crosses a threshold. The union polynomial restores those names, beyond the anonymous Lévy intensity.

The real arithmetic problem is still to show vanishing of the genuine joint-limit mismatch; this theorem extracts more from a fixed law but does not itself rule out such mismatch.
