# A repeated two-fold guarded switch with primorial exponent 47/20

[Riemann's span-104 example](https://github.com/eliottcassidy2000/math/blob/697d4d1882f5a79cbd79ddfc5722095f10440f14/research/riemann-gilbreath-two-guarded-switches-wheel-floor.md) shows that two optional prime bits can be hidden after two folds without failing their wheels. There is a repeated template for any number r, with an exact exponent for its **full-union** wheel cost:

    least admissible homothetic span = exp((47/20+o(1))r).

Here every optional site in every block is included when testing the wheel, a sufficient condition for the individual masks. This is not a lower bound over mixed geometries or over masks tested separately.

## Guarded block and union

Take the scaled six-gap block L·(6,4,1,3,4,6), with the middle two gaps swappable. In the notation of the two-fold criterion, m=4, s=2, d=1, both guards are 6, so |m−s|=|6−m|=2d. Glue successive blocks by their shared 6L gap. The block spacing is 18L; the full union of selected and optional sites before scaling consists of the r translates
     
    18j + {0,6,10,11,13,14}, 0≤j<r,

and the final two anchors 18r and 18r+6. The span is (18r+6)L. Each swap disappears after two folds in any common exterior. Change one bit at a time to conclude that all 2^r masks share their entire second fold.

## Exact asymptotic wheel cost for this family

For primes p∤18L, rescale residues by (18L)⁻¹. Each of the six offset types becomes a cyclic interval of r consecutive residues. Its start corresponding to offset a is (a+k p)/18 with k≡−a p⁻¹ mod 18 and 0≤k<18, for p>18. Thus, up to O(1) in gap length, the largest spacing of starts is p g/18, where g is the largest circular gap among the six residues a multiplied by the unit −p⁻¹ modulo 18. Final anchors extend two intervals by one site; this also changes the coverage threshold by only O(1). The gap table is

    unit u mod 18      ±1    ±5    ±7
    largest gap g        6    10     8.

A union of cyclic r-intervals covers the prime wheel iff successive starts are no more than r apart, up to that one-site endpoint adjustment. Consequently a prime in these three class pairs forces p|L up to respective thresholds 3r, (9/5)r, (9/4)r, all with O(1) cutoff errors. Conversely putting all wheel-covering primes in L suffices, since scaling then sends every site to zero at that prime. Include 2 and 3 directly. Taking the product of exactly these required primes minimizes the scale, up to fixed choices that do not change the exponent. The fixed-modulus PNT now prices

    log L = [(3 + 9/5 + 9/4)/3 + o(1)]r = (47/20+o(1))r.

This uses the same named wheel sweep as the [one-fold shared-gap exponent](https://github.com/eliottcassidy2000/math/blob/4c411312994ba681200e6ec8447287adec8bffa3/research/heraclitus-gilbreath-many-shared-selectors-primorial-span.md), but the six start residues and their gaps are different. As in the span-104 construction, Dickson would realize each mask on actual consecutive primes by forcing the omitted sites composite first. No all-mask actual-prime cube is asserted here.
