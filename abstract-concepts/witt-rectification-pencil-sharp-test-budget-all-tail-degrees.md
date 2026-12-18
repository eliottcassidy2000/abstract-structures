# Sharp box tests along one tail-translation pencil

[Ramanujan's multiple-box calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/819627320abc4c7fca6d4e6afeb8915c57e0b7ec/sources/witt-rectification-multiple-box-pencil-exact-overlap.md) gives the exact one-tail overlap when different pencil parameters have different boxes. Here keep **the same** target box for every parameter, allow all tail degrees through D, and ask how many parameters certify passage for the entire pencil.

Let tau_t send a named tail z to z+tC while keeping the other variables fixed. Work in a weight slice so that z and the fixed homogeneous correction C have the same weight. Let B be a fixed linear target space in that slice (in particular an original-slot rectangle). For a polynomial P of z-degree at most D, membership tau_t(P) in B at D+1 distinct field elements implies membership for the entire pencil, even after any scalar extension. The reason is simply that the image in the vector-space quotient by B is polynomial in t of degree at most D; Vandermonde interpolation forces it to be zero. Equivalently every Hasse coefficient C^j(partial_z^[j] P) lies in B. These coefficients, rather than repeated tests of the original vector, are the exact entire-pencil condition in small characteristic as well.

## Sharpness already for a rectangle

Assume the field has at least D+1 elements, D>=1, total weight of z is p, and z belongs entirely to the left slot. Take a homogeneous C of weight p with a positive opposite-slot degree delta (for example C=x^(p-1)y with delta=1). Given any chosen distinct parameters t_1,...,t_D, put

    P = product_(i=1)^D (z−t_i C).

Choose the left cap Dp and right cap D delta−1. All terms with at least one z have right degree at most (D−1)delta, and satisfy both caps. The pure head term of tau_t(P) is C^D product_i(t−t_i); if its coefficient is nonzero, it has a monomial of right degree D delta and fails the rectangle. Thus the passing parameters are exactly the chosen D, and no smaller fixed sample can certify the full pencil. The same witness defeats any deterministic adaptive certificate with at most D distinct queries on the all-pass transcript, by choosing its roots to be the queried parameters.

If up to b membership reports can be falsified and each query uses a distinct parameter, no non-passing polynomial can supply more than D+b reports of passage. In the separating two-hypothesis problem (all parameters pass versus not all pass), the exact fixed query budget for correcting b false bits and r erasures is D+2b+r+1 provided there are enough parameters: the all-pass report word has Hamming distance at least number-of-queries minus D from any other report word, and the same rectangle witness attains equality.

This is a finite certification cost for a common rectangle, not an overlap formula for boxes varying with the parameter or a claim that original Lean caps can be transported without loss.
