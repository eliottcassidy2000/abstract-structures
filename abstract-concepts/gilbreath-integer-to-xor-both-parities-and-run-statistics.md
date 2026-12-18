# An integer cutoff certifies both parities and all odd-modulus runs

Source-first chain: [one binary lane](https://github.com/eliottcassidy2000/abstract-structures/blob/c4036a2763011cd4ba5800364adef8577436c491/abstract-concepts/gilbreath-depth122-actual-binary-lane-runway.md) → [both lanes through 30 million](https://github.com/eliottcassidy2000/math/blob/a6b756e34d9e2fc57c6234c01e6bd78e8e13908a/research/hardy-gilbreath-both-parities-wide-actual-prime-runway.md) → [both lanes through one billion](https://github.com/eliottcassidy2000/math/blob/d92929432c04cc31d116ba423e40eb7cc49f2faf/research/gilbreath-billion-moving-window-both-parities-depth247.md).

**Transfer.** Once an entire finite integer row is binary, the remaining triangle is literally its binary XOR triangle. The subset zeta transform recovers its leading tape; any modulus at least two sees zeros at exactly the same places. One binary spatial lane at the input only certifies every second depth; one fully binary row certifies both.

**Physical marker.** In the billion-scale window starting at prime 4,640,443, the last nonbinary row is at depth 246. Its sole nonbinary cell is a height 2 at zero-based offset **22,838,197**, supported on consecutive primes from **436,272,743** to **436,278,079**. At depths 244 and 245 the right endpoint of the unique hot cone is also 436,278,079: the left endpoints are 436,272,799 and 436,272,787. That fixed right endpoint distinguishes this moving last defect from the behavior of the leading tape.

**No transfer.** A binary cutoff for this one finite window supplies neither a cutoff for arbitrary starts nor a bound for the left edge anchored at 2. The measured maximum runs (25 zeros; 23 ones after depth 247) are depth runs, not horizontal runs.
