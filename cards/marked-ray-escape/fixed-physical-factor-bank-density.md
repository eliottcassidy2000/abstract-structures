# Fixed physical factor bank: prime-corridor miss density

**Aliases:** private divisor window, finite-cache exclusion, rough named offsets.
**Carrier:** prime launch P and a fixed set A of positive half-gap addresses, physical lookback H, and a finite prime cache S containing all primes ≤H.
**Operation:** discard the nonzero launch residues −2A at each prime in S. CRT multiplies the surviving fractions among reduced residues. Any longer fixed composite prefix can be required at the same density. A shared factor would divide the half-difference, so a survivor has no anchor in the full odd window.
**Preserves:** exact density of finite physical-window misses and existence before an actual consecutive successor. **Forgets:** which addresses the prime-derived fold marks hot and the distance in prime-launch ranks.
**Test:** A={1,3}, H=13 has miss density 1/9; A={1,2} fails already mod 3. This is the finite private-divisor direction of Sierpiński covering, not a universal cover.
[Derivation and checked prime fixture](https://github.com/eliottcassidy2000/math/blob/3a9ae16617a50e873bdd3b6057bb8bad22abc7ad/research/heraclitus_gilbreath_fixed_physical_factor_bank_density_20261214.md).
