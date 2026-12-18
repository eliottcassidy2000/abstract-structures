# Fix the digit histogram: count the slow CRT frequencies

[Kaczynski's fixed-histogram and fixed-suffix theorem](https://github.com/eliottcassidy2000/math/blob/main/research/hardy-littlewood-fixed-digit-histograms-marked-crt.md) bounds an individual Fourier mode by an adjacent-swap argument, then uses the number of all modes. Keeping the same reversible swaps but **counting the sparse carry itineraries of the slowly decaying modes** enlarges the modulus range from exp(c sqrt(k)) to exp(c_A k/log k) with any prescribed polynomial relative accuracy.

Fix b≥2 and δ>0. Pick k upper digits uniformly among permutations of any fixed histogram containing at least δk zeros and δk ones, and keep an arbitrary lower suffix fixed. Leading zero is allowed in the upper block; a fixed leading digit can be taken out of the random block. For a modulus m coprime to b set g=gcd(m,b−1), M=m/g. The number N is confined to one class r_0 modulo g. On each residue r in that class, uniformly in the histogram, suffix and r,

    | M·Pr(N=r mod m) − 1 |
       ≤ (1+C_b exp(−c_(b,δ) Q))^L − 1,
    L=1+ceil(log_b M),  Q=floor((k−1)/L),

when M>1 and k is larger than a constant depending on δ. When M=1 the histogram fixes the residue exactly. In particular for every A>0 there is c_A>0 such that m≤exp(c_A k/log(2k)) gives relative error O(k^(−A)). The same relative error holds for any union of compatible residues (including one marked CRT class). As in the original result, restricting a modulus supported on primes dividing b is handled by fixing a long enough suffix first, not by placing those primes in the Fourier estimate.

## Proof

Pass to (N−r_0)/g mod M. A swap of 0 and 1 at adjacent upper positions i,i+1 changes the h-th character by the phase with angle h b^(r+i)(b−1)/(gM), where r is the suffix length. Since gcd((b−1)/g,M)=1 and gcd(b,M)=1, its frequencies are exactly a relabeling h→h' of Z/M; the angle is h' b^i/M.

Call time i active if the distance of h'b^i/M to an integer is ≥η, with η=1/[2(b+1)]. If there are B active times among i=0,…,k−2, greedily take at least B/2 nonoverlapping adjacent pairs of positions, and truncate to floor(δk/4) pairs. The retained number is at least c_δ B. Conditional on the unordered pairs and all other digits, the order in each 0/1 pair is an independent fair choice, so that pair contracts the character by at most cos(πη). Reveal the unordered pair types in order. Until all selected pairs are revealed, at least δk/2 copies of either digit are left, so each has conditional probability ≥δ²/2 of carrying {0,1}. Iteration bounds the absolute character by exp(−c_(b,δ) B). This is the original reversible-swap mechanism.

The difference is to sum this bound with the geometry of **active times**, not with M. Let B_L(h') count active times in its first L successive positions. The full B dominates the sum of B_L(b^(jL)h') over j=0,…,Q−1. Multiplication by b permutes the nonzero frequencies modulo M. Hölder applied to these Q identical-norm functions gives

    Σ_(h'≠0) exp(−cB(h')) ≤ Σ_(h'≠0) exp(−c Q B_L(h')).

For Q=0 the bound used below follows directly because there are only M−1 modes. For Q>0, to count frequencies with B_L=t, use the centered representatives x_i∈[−1/2,1/2) of h'b^i/M and record integer carries z_i=b x_i−x_(i+1), i<L−1. Their alphabet has at most b+2 values. Unless position i or i+1 is active, |z_i|<(b+1)η<1 and hence z_i=0. A given set of t active positions permits at most (b+2)^(2t) carry strings. Each carry string determines at most one frequency, since two compatible x_0 differ by less than b^(−(L−1))≤1/M (iterate the common carries and use x_(L−1)∈[−1/2,1/2)). There are no nonzero frequencies with t=0: that itinerary has all carries zero and includes h'=0. Sum the binomial bound over t≥1 to get the displayed expression (take C_b=(b+2)^2). Fourier inversion bounds the *relative* error on the quotient by this summed absolute mass; choosing c_A small proves the stated modulus range.

## What it buys in Hardy–Littlewood

Fixed marked suffixes, exact digit histograms, and a joint CRT wheel fit on a strictly larger **integer** bank, including moduli with logarithm of order k/log k rather than sqrt(k). But log X is comparable to k and these moduli are still X^{o(1)}. The [uniform small-product mass bound](https://github.com/eliottcassidy2000/math/blob/c9873eae392b0a9529e54487fe33eda1bf4661a1/research/hardy-littlewood-two-mark-small-crt-mass-bound.md) shows that even the enlarged range can account for at most O((log log X)^(-2)) of the two-mark main-term scale. This does not give a prime-weighted estimate or prove the triangle-deficit bound.
