# A Chebyshev transfer puts the odd three-loss plateau above 2.3185 × 10^34

**Scoped consequence for the odd three-unit first-failure route only.** Use the [joint pair-wheel certificate](https://github.com/eliottcassidy2000/math/blob/12621fdee22843b959c041b15b60f64d47ad5371/research/weil-gilbreath-three-loss-joint-pair-wheel-potential-fence.md): it supplies a block of exactly L=345744867380 actual consecutive prime gaps with physical span at least T=129501139444362196816778. Write a,b for its first and last primes. Then
\[
b>2.3185\,10^{34},\qquad a>2.31849999998\,10^{34}.
\]
These are location bounds; this does not assert absence of other failure routes, or the existence of this one. No RH assumption is used.

## The two observables cannot both be small

Let θ(x) be the sum of log p over p≤x. Because **every prime** in (a,b] is a listed endpoint in the certified block, θ(b)−θ(a)≤L log b. This step would fail for arbitrary wheel walks or a subsequence of primes. If θ(b)≥(1−m)b and θ(a)≤(1+A)a, it follows that
\[
b-a\le (m+A)b+L\log b,\qquad
a\ge\frac{(1-m)b-L\log b}{1+A}.
\]
The first inequality uses a≤b to simplify the error. The upper cap on physical span now rises monotonically with b. The lower cap on a rises monotonically when b>L/(1−m), which holds for all b used below.

The primary input is [Broadbent, Kadiri, Lumley, Ng and Wilk, Table 14 and Corollary 2.1](https://arxiv.org/pdf/2002.11068#page=31), unconditional explicit bounds for θ. First take A=19338/10^12, globally (rounded up from Corollary 2.1), and m=19667/10^12, valid for b>10^19 by Table 14. We already have b>T>10^19. Put X=3.32·10^30. Since log X<71,
\[
(A+m)X+71L=129496600024547885583980<T.
\]
Thus b>X. The second inequality gives a>3.3199998·10^30>e^70, where the last comparison follows from e<2.72. This bootstrap matters: it permits using the sharper row at both endpoints, not just the upper one.

For x>e^70 take A=27923/10^16 and m=27930/10^16, now the sharper Table 14 row. Put X=2.3185·10^34. Since log X<80,
\[
(A+m)X+80L=129495180527659589390400<T.
\]
Hence b>X, and applying the lower cap to a once more gives a>2.31849999998·10^34. All decimal constants used in the comparisons are exact rationals; the logarithm upper bounds follow from e>2.7, with elementary integer powers.

## Integer replay

    const L=345744867380n, T=129501139444362196816778n;
    for (const [B,A,m,X,cap,C] of [
      [10n**12n,19338n,19667n,332n*10n**28n,71n,33199998n*10n**23n],
      [10n**16n,27923n,27930n,23185n*10n**30n,80n,231849999998n*10n**23n]
    ]) {
      if(27n**cap<=10n**cap*X)throw Error("log bound");
      if((A+m)*X+L*cap*B>=T*B)throw Error("span");
      if((B-m)*X-L*cap*B<=(B+A)*C)throw Error("start");
    }
    if(272n**70n>=100n**70n*33199998n*10n**23n)throw Error("bootstrap");

The same calculation turns a future improvement in the span floor into a location floor without another prime search. It also gives an upper bound on H at a given endpoint, since the already-proved pair charge makes the span at least L(H+2). It does not bound b from above, so it does not force an infinite contradiction.

## Three independent archive comparisons

- [Toric hidden pairing from an exceptional valuation](https://github.com/eliottcassidy2000/math/blob/55a9cd9709719fc5124917338cbeba0e9fc53d74/05-knowledge/results/kaczynski_habiro_toric_hidden_pairing_and_sharp_obstruction_20261211.md): original height-one screens miss a codimension-two defect. Here a finite wheel is preserved, but switching observers to the weighted count of actual primes supplies information not present in its unit states.
- [Factorial Vandermonde observer](https://github.com/eliottcassidy2000/math/blob/55a9cd9709719fc5124917338cbeba0e9fc53d74/01-canon/theorems/THM-3365-factorial-vandermonde-all-power-detection-benchmark.md): unsigned exponent data miss the coefficient character. The comparable distinction here is between unweighted label count L and the log-weighted θ increment; the exact log inequality quantifies the transfer rather than replacing them by equality.
- [Euler-brick census](https://github.com/eliottcassidy2000/math/blob/14c9cef513d7747be0fbcaeb5f38dda4a35c5d6b/05-knowledge/results/kaprekar_cuboid_20260928.out#L9): integral face diagonals do not supply the space diagonal. Likewise a residue path can satisfy every wheel tested without supplying the density of actual consecutive primes in the filled physical interval.
