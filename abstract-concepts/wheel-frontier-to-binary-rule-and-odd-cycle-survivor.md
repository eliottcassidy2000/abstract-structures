# Wheel frontier → binary rule, or periodic survivor

**Mechanism.** Store one residue of the running labels and the active right
edge of the absolute-difference pyramid. A finite tape segment is a partial
map of this coupled state. Compose segments by composing maps, as with the
[guarded Zeckendorf seam](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/05-knowledge/results/curried_euler_zeckendorf_seam_20261209.md),
not by multiplying separately feasible residue and height marginals.

**Exact transfer.** For normalized gaps 0..3 and running labels units mod 30,
the fourth absolute-difference row is binary. Its integer update is the
staggered Rule 90 polynomial 1+S⁴. Four is sharp even on consecutive
primes. With cap four, a 5-slot wheel-legal tape instead enters a nonzero
even-weight binary orbit scaled by three; the shift algebra gives order
15. Finite extra wheel primes can be absorbed by scaling, at the price
of increasing the cap. This identifies what extra arithmetic estimates
have to control. It is not an all-depth theorem about the prime tape.

**Navigation.** Look here for curried finite-state tests, arithmetic wheel
constraints, phase-mark transport, and zero-pulse dynamics. The triangular
grid shows geometric factors before folding; the finite-state theorem
certifies when the magnitude coordinate after folding may actually be
discarded. The odd-cycle obstruction is exact for the cyclic shift,
not an identification of the shift with a tournament.

[Proof and short replay](https://github.com/eliottcassidy2000/math/commit/0e1f0539b07acc552c0b5707ba146a677ccb0ee5).
