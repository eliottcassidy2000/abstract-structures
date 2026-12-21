# One tournament bit, two ways of reading it

**Carrier and marks.** Bit m of A000568(2m), measured from the units bit. On integer addresses its support consists of m=2 and powers of primes 3 mod 4. On consecutive odd prime addresses it becomes the prime colour modulo four. Keep the prime order and the normalization: the unnormalized units bit and a consecutive-n scan are different reads.

**Exact transfer.** [The tournament-to-prime-rank dictionary](https://github.com/eliottcassidy2000/math/blob/d7fd632b3c3eb80e164ee957caf68c80a7692570/research/weil-a000568-gilbreath-prime-rank-and-mrb-colour-rails.md) reads the parity of height d in the interior prime half-gap triangle from the submask ranks of d+1. At d=2^s−1 only the first and last of those prime ranks are needed. Two actual blocks matching the full ordered mod-24 colours, total span, and first six left entries still finish at 4 and 0.

**Other observers.** The integer-address support has size asymptotic to X/(2 log X), so its canonical binary words cannot be recognized by a finite-state bit lookup. The same mark, signed by colour, splits the random linear MRB prime bank into two asymptotically independent Gaussian probe rails with identical Gram matrices. This is not a probability law for successive prime colours, a modular-form identification, or a proof of the leading Gilbreath wall.
