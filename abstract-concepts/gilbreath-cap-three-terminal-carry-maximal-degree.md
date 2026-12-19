# Cap three has maximal conditional carry degree at every triangular depth

The [cap-two linear carry and cap-three local switch](https://github.com/eliottcassidy2000/math/blob/19b1ffa53faba3982aa2cb7a1fedfbce3b1a4247/research/gilbreath-cap-two-exact-linear-carry-cap-three-switch.md) shows the local loss of linearity. Here the complete terminal Boolean degree reaches the number of input sites, even on one very simple fixed parity pattern.

Take a row with values a_0=1+2x_0 and a_j=2x_j for j=1,...,t, with each x_j Boolean. After t ordinary neighboring absolute differences, its single output has parity 1, and its high bit is exactly

    x_0 product_(j=1)^t (1+x_j)  over F_2.

In particular its algebraic degree is exactly t+1, the largest possible on t+1 inputs. Thus no bounded-degree polynomial of the high bits can perform the carry read even when there is only a single odd site in the prescribed parity tape. This is a degree statement, not a time lower bound.

**Proof.** After each row the low parity pattern still has one bit at the left endpoint and zero elsewhere. The even sibling supplied at the r-th fold is twice Q_r, with Q_r = sum_(j=0)^(r-1) binom(r-1,j) x_(j+1) in F_2, from the purely even right cone. For an odd left parent (1 or 3) and even right parent (0 or 2), the new high bit equals the old one times (1+Q_r). The map (x_1,...,x_t) -> (Q_1,...,Q_t) is unit triangular, so the product of (1+Q_r) is exactly the indicator that all x_j=0. The argument also describes the first drop: if the left state starts at 3, it first goes to 1 at the first nonzero input high-bit index, and cannot recover on this parity fiber.

**More general observation, not proved.** For any fixed low-bit word, the highest possible monomial x_0...x_t has coefficient zero whenever the output parity is zero: both final parent parities agree, so their high bits only XOR, and each involves at most t of the t+1 input variables. In the opposite case the coefficient was one for all 1,020 low-bit words at depths 1 through 8, by computing the XOR of the output high bit over every high-bit assignment (the full Boolean coefficient). This suggests, but does not prove, that this coefficient equals the Pascal output parity for all low-bit words. The stated endpoint result is unconditional in the capped model; no actual prime gaps or prime-2 wall are modeled by its free high bits.
