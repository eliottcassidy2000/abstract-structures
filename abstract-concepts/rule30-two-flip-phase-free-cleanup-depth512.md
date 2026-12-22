# Rule30 two-flip cleanup: contraction and safety as separate coordinates

**Carrier:** recurrent quaternary inverse stack. **Mark:** deepest nonzero singleton m; first nonzero layer determines tail width. **Move:** a compiled desired-output pulse with rightmost suffix 111000111. **Invariant:** its every positive F-project has a forbidden run, so every recurrent ordinary state strictly shrinks in tail width. This is all depth, independently of the interior pulse bits.

**Exact finite safety:** flip zero-based positions 9 and 26 of the established C pulse, giving D=11111011101101110111011011011001100000111111000111000111. All 62,258 recurrent states through depth512 avoid the reject basin except the mark itself, checked in full at192 and on 46,080 new births at193..512. The original C still has two bad orbits, and no new births at385..512. Thus this new D eliminates the common-phase scheduling constraint for every recurrent residual at k<=512.

**Termination:** apply D, pad back into recurrence, repeat; zero padding preserves the first nonzero layer and cannot enter reject basin from outside. Strict width decreases guarantee all ordinary states reset within k-1 pulses. Paired physical B/D certificates reject exactly three of 4^k guesses. A phase-aware conservative schedule at512 has width 5,651,837; optimization remains open.

**Failure/next:** no all-depth safety proof yet; no proof that finite absence of bad states persists. Preserve the exact earliest failing birth, if found.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/eac34b6c128af74ca7db417d6605b63cd6993910/research/euclid-rule30-two-flip-no-bad-basin-recurrent-compiler-depth512.md). [All-depth right-tip factor](rule30-moving-right-tip-universal-run-veto.md), [phase pad](rule30-phase-transient-bound-moving-prefix-tail-cleanup.md). Not the Rule30 center prize.