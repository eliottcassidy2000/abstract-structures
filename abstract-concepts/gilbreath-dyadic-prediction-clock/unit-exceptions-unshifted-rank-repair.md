# Unit exceptions lose a mode at one lag, not across the unshifted bank

At the [lag-16 algebraic-unit exceptions](lag-16-unit-rank-defect.md), the single-lag Hankel rank is 31. The [unshifted table](../gilbreath-unshifted-prediction-rank.md) nevertheless has full rank at both biases through 64 lags. Subtract opposite phases and take the determinant on each dyadic contrast block over the algebra of the bias polynomial. A reduction modulo 5 gives an invertible linear map on the entire degree-14 quotient, proving that no root of the polynomial can annul the tested determinants. This repairs the bank without taking extra zero-run shifts and without approximating either real root.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/3610dbd05e71effaecfad5e263958603761872d5/research/gilbreath-algebraic-unit-unshifted-rank-repair.md). Finite certificate for the iid model, not an estimate for the prime tape.
