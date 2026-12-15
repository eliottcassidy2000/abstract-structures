# Square-root height for simultaneous Gram repair after adding rows

The [exact local row budget and CRT construction](https://github.com/eliottcassidy2000/math/blob/514285354e3a1799a0263b5833a766f01ebb2930/research/odd-adic-exact-orthogonal-repair-all-jordan-depths.md) minimizes the row count but does not control coefficient height below the ordinary CRT bound. Here is a complementary sharp-height construction at a larger, modulus-independent row count.

Fix an integer matrix L with n columns, put G=LᵀL, and let E be the number of nonzero entries strictly above the diagonal of G. For every sufficiently large positive integer M there is an integer matrix B with at most E+4n rows satisfying G+BᵀB=M I and max |B_ij|≤√M. This works even at even moduli. It does not claim the minimum possible local row count at that height.

For each i<j with G_ij≠0, reserve one row with entries G_ij at i and −1 at j. Summing their outer products cancels every off-diagonal entry of G exactly and leaves a fixed diagonal d_i≥0. For each column i, use Lagrange's four-square theorem to represent M−d_i as a sum of four squares and put the roots in four private rows. All these entries have absolute value at most √M. The earlier reserved entries do too once M≥max d_i, since each of their squares contributes to some d_i.

Conversely, for fixed row budget t>0 and at least one nonzero column of L, every repair modulo M satisfies t||B||_∞²≥M−G_ii for any i with G_ii>0: its positive integral total squared norm must be a positive multiple of M. So for fixed matrices the height Ω(√M) is unavoidable. Local minimum rows and global minimum exponent in height are separate objectives; this gives one explicit feasible point of their tradeoff.
