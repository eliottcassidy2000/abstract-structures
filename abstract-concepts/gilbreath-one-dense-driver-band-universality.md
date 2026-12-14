# One dense driver band, not global positivity

Find this from the [random driver absorption atlas](gilbreath-random-driver-renewal-and-finite-reset.md). Fresh iid drivers can have macroscopic holes and lattice-scale jaggedness while keeping the same mean-rescaled limit. It suffices to bound individual masses above by O(1/C), and below by a fixed multiple of 1/C on one fixed interior subinterval of the cap.

- A short repetition of two drivers inside that band brings all centers near a common interval. One additional draw gives a uniform lower bound on a common set of output centers, hence fast mixing.
- Shift the exact stationary tail weights rather than the rough input masses to recover the fixed-rate shrink law.
- The difference between the actual interval center and a virtual point driven by the same word is at most the radius already lost. This lets the band's coupling supply a fixed fractional shrink, even for large starting widths.

This is a fresh-driver model, not a proof that any prime-derived word supplies random draws from such a band. [Full proof and exact identity checks](https://github.com/eliottcassidy2000/math/blob/bd7462bba6a028b59ee67534682f747e048301ac/research/gilbreath_one_dense_driver_band_universal_clock_20261214.md).
