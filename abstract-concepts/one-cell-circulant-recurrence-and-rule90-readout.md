# One marked cell and the full circulant recurrence

**Intake.** Separate an autonomous state of a given period, a single prescribed output word, and the ability to display every word of that period. For a binary circulant, all possible single-cell traces are precisely the recurrence space of the operator minimal polynomial. Any relation at one cell holds at all cells by shifting. Consequently the first D cell reads are independent for D the minimal-polynomial degree, and each trace has exactly 2^(n−D) seeds.

**Rule 90 sizes.** For a nonzero temporal eigenvalue, each spatial root has nonvanishing derivative under X+X⁻¹. Thus repeated-root thickness is preserved and is exactly the spatial power-of-two factor. For any odd m, the minimum ring for all binary words of period dividing 2^a m is 2^a times the minimum odd ring for universal m-period words. This gives 1,260 for 36, 1,747,620 for 108, and 360,287,970,189,639,660 for 324 using the certified odd spectra. A particular word can omit modes and cost less.

[Proof](https://github.com/eliottcassidy2000/math/blob/565d44f8fb5a03d697d35d2851ffb13ba788492a/research/rule90-one-cell-readout-minimal-polynomials-and-mixed-periods.md). Compare the [arithmetic alias card](selfridge-rule90-arithmetic-aliases-and-sidecars.md): choosing a word or recovering its seed does not certify any integer property of the residues used to construct it.
