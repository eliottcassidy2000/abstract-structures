# Antipodal floor carry → tagged divisor shores

**Use when:** connecting cubic floor reciprocity, F=U+S, and the nine-clock prime/copy labels. [Full proof and replay](https://github.com/eliottcassidy2000/math/blob/79d82038e52ff778d1a9714d8db2394ea6cace09/research/weil-cubic-floor-walls-and-optimal-divisor-readout.md).

Keep the local paired carry, not its sum. The ij and (n−i)j floor entries sum to j−1+[n|ij]. Quotient equal rows and discard the empty unit layer; row inclusion gives precisely the proper divisor order. Add its endpoints: primes are atoms, squarefree elements are their joins. Complement is the least neighboring column in the quotient.

For each ℓ^a dividing n exactly, the column n/ℓ^t reads the one-bit valuation threshold t. When n has at least two distinct prime factors, one column per threshold is necessary and sufficient for bitwise order recovery. In the three divisor-balance families p, p³, p²qr the exact budgets are 0, 1, 4. The p²qr words in p,p²,q,r order make the inherited tags 1000→1100, 0010→1110, 0001→1101. The separate cubic wall picks out 1011, namely pqr; it does not pick out the nonsquarefree shore. For p³ the cube wall marks both proper classes, but the square wall distinguishes them. Reuse the labeled carry when the symmetry requires knowing which class was hit, not merely the total number of boundary points.
