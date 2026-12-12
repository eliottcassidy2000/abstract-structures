# Signed-pair population exchange

A fixed four-port board prescribes the signed totals of its three contact types. Reassigning one positive and one negative row together changes populations without changing those totals. Choose a low-energy opposite pair using the mean squared row norm. The population penalty forces an optimal allocation within O(√n) of balance, and rounding to any nearby parity-feasible populations changes the optimum by O(n), below the order n^(3/2) cross-flux correction.

This preserves regularity but does not determine the leading cross-flux constant. [Proof](https://github.com/eliottcassidy2000/math/commit/eabcb74094e32b954b46e609daf95acb54b17c98).
