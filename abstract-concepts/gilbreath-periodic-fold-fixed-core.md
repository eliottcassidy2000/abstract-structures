# Periodic fold reset is a fixed-interval test

**Carrier.** A parity rail of possible nonnegative heights under repeated folds h↦|h−e|. A proposed fold cap or total charge does not determine the behavior of a physical word.

**Test.** One block gives a 1-Lipschitz map F. A finite periodic orbit is isometric and can only fix or reflect, so the exact recurrent core is the integer-endpoint zero interval of F²(x)−x. Binary search takes O(word length × log(cap+1)). From a complete input rail reaching the cap, the output at even period boundaries converges to the corresponding parity slice of that interval. Reset means one surviving site. For a returning center, the minimum clearance from the actual folds gives the largest symmetric surviving interval.

**Lost mark.** Cyclically shifting the word transports the core with the parity of the moved prefix. Swapping (1,3) to (3,1) changes the even core from {2} to {0,2}, though both words have the same length and charge. Repeating residues alone is not repeating the integer drivers.

[Proof and exact checks](https://github.com/eliottcassidy2000/math/blob/408922b0174e70bd255ef56e47955abb02e3fd93/research/fermat_gilbreath_periodic_fold_fixed_core_20261214.md).
