# Orbitwise repair distance is not repair multiplicity

A Frobenius-invariant label register on two binary lanes can be repaired to commute with both pinned translations. Each square of input points contributes four corrected labels. Minimum change uses local majority, but the majority *multiplicity* is independent data.

For each nonpin Frobenius orbit O of squares, let c_a count corrected label a on a representative. Its repair polynomial is Σ_a z^(|O|(4−c_a)). Multiply the local polynomials. Odd-order stabilizers do not swap points of a square, so every local choice transports consistently. The smallest exponent is the optimal distance; its coefficient is the exact number of nearest repairs.

Over F32 the 360 radial inputs with 500 edits have between 2^18 and 2^25 nearest Frobenius-compatible repairs. Their ordered (input, repair) count is 1,591,738,368. An explicit F128 radial register needs 7,567/16,384 edits; optimality there is unknown. The count does not impose additivity or a polynomial-degree limit on the repair.

[Proof, census and larger-field fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e8d36e3bbc1a9fa5616ea42f63ad931d295725d/research/fermat-project11-radial-repair-enumerator.md).
