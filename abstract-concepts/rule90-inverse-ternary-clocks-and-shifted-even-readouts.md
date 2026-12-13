# Shifted Rule 90 can run a clock it cannot read out as a cover

Start with the [five-site shifted Rule 90 clock](shifted-rule90-fermat-petersen-three-five-clock.md) and the [mixed Pascal cover register](petersen-physical-hamilton-shadow-and-pascal-registers.md). Keep the distinction between an exact state period, a linear time-word readout, and a nonlinear quotient clock.

**Exact contrast.** Ordinary Rule 90 needs 252 sites for period 36; a one-cell shift changes the minimum to 504. The shifted update minus identity is a spatial shift by two sites, hence invertible on every ring. The sum over a whole period vanishes. Consequently no linear readout of shifted Rule 90 on any ring can output one of the 144 valid Selfridge XOR words, which all have odd weight 23. An autonomous clock is not an output encoder.

**Inverse spectral law.** At ternary scale 3^a, inverse unshifted spatial roots solve z²+λz+1=0, and all have the same order by conjugacy and inversion. In the one-cell-shifted rule the minimum size is 3^a times the order of λ+λ⁻¹, with λ primitive of order 3^a. This is the norm/ratio decomposition over the quadratic finite-field extension. For exact period 27 the two sizes are 87,381 and 13,797; for 81 they are 2,573,485,501,354,569 and 10,871,635,887. These are statements about the marked operation, not about prime support or minimum Sierpiński coefficients.

[Proof and exact field replay](https://github.com/eliottcassidy2000/math/blob/7ae86fe2558c9cb80933abbfd0f7b8f7a58cba6e/research/fermat_rule90_inverse_ternary_clock_and_shifted_readout_20261213.md).

**Full 36-word image.** All four time rails modulo 4 must have even parity. The 504-site ring realizes the full 32-dimensional rail-even space through one fixed cell. Every valid Selfridge-bank XOR word has exactly three odd rails; the best shifted linear output is therefore exactly three bit flips away. [Proof and census](https://github.com/eliottcassidy2000/math/blob/6248164995c4892db8f756c79f07fb75fa98de5e/research/fermat_rule90_inverse_ternary_clock_and_shifted_readout_20261213.md#the-full-36-step-image-and-exact-distance-three).
