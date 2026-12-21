# Sparse syndrome stopwatches and monotone reset composition

When an observation is a j-fold discrete integral of a known source, deciding whether it can have weight 0 or 1 uses only the source, not its free integration constants. For XOR, the possible singleton source signatures are translations of the submask row of j. Read until no signature remains. This is the exact quota-two clock; quota-one is the first nonzero source tick plus j+1.

If a reset modifies a special first bit, the local clock can lose monotonicity. Take its lower envelope over future admissible starts before max-plus composition; the free j initial bits give a finite stopping criterion for that envelope. Retaining the parity of the reset cap is necessary. A marked cut budget then permits a small dynamic program over the number of expensive steps, without reconstructing the hidden state at each step.

[Gilbreath application, proof and exact replay](https://github.com/eliottcassidy2000/math/blob/32e2081aa0649da27fcc49a1d67cb77476d27aac/research/shannon-gilbreath-mixed-charge-dense-suffix-ceilings-3055-3056.md) gives actual-source ceilings 3055 and 3056 for two dense suffix ledgers; these are not universal bounds for Gilbreath itself.
