# Rare shuffle nonmerger changes the longest hot run

Read the [fixed-count survival-rate and rail-memory card](gilbreath-fixed-count-23-survival-rate-and-rail-memory.md) and the [dyadic donor clock](https://github.com/eliottcassidy2000/math/blob/bede7609a6a0d27941fcb95edd4500da379a8fbb/01-canon/theorems/THM-3343-shifted-donor-rotation-bisects-exactly-the-dyadic-annuli.md). A run length is a clock coordinate; parity alone loses its lifetime.

For shuffled twos and threes, a surviving rail forces all interior runs of threes to be even. After dividing their lengths by two and retaining endpoint parity, the state is a uniform integer composition. At a fraction p of twos, the longest run grows like 2 log(m)/log((1+p)/(1−p)) under nonmerger, versus log(m)/log(1/(1−p)) without that conditioning; m is the number of twos. At the lattice extreme threshold, the count of long runs has the Poisson limit and is asymptotically independent of the endpoint parity mark. The endpoint mark itself stays relevant to the terminal triple.

This is an exact finite shuffle and asymptotic comparison, not a randomness or gap hypothesis for primes. [Proof, exact distribution and replay](https://github.com/eliottcassidy2000/math/commit/9c7f1db1b3e9815bfa6c6d2b5c8bede7a2f2a40f).
