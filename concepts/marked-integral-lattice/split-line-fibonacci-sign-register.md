# Split-line Fibonacci sign register

**Carrier.** Three nonzero sign involutions of the split test conic, paired with the three nonzero two-width states of the [Zeckendorf–Ferrers shift](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md) modulo 2.

**Map.** The XOR of the root-move labels is x, and their number modulo two plus the lift choice is d. The marked endpoint s reads d+det(x,s). Summing the three endpoint bits recovers d; two independent endpoint labels then recover x. Applying the Fibonacci matrix concurrently to x and the labels preserves the bit pairing. The coarse norm stays fixed and forgets the whole register.

**Lattice test.** An all-negative lift and the three one-positive lifts have pairing rows (1,0,0,0) and (1,e_i) on the pullback line and positive coordinate sheets. This gives primitive coordinate classes by integral transport. It does not constrain every exceptional coefficient, lift the marked algebraic cycles to the pinned fiber, or identify the two geometric norms. Nor is the sign register the A/B/C normalization cursor.

[Construction, geometric extension and proof](https://github.com/eliottcassidy2000/math/blob/548c397f87994a80ac7a3bf9adff5725fd944894/research/eight-plane-fibonacci-character-carry-and-primitive-coordinate-witnesses_20261215.md).
