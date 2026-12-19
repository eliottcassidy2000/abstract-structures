# Exact repair width for equal power columns on any number of complete rows

The [two-row power-column law](https://github.com/eliottcassidy2000/math/blob/83c20882f357f54e401844c71ece5217874bf237/research/moonshine-two-row-power-columns-exact-repair-width.md) extends to arbitrarily many rows when the wiring is complete. Let every column have demand P=p^a; all row margins are multiples of P. A batch of width B consists of at most B simultaneous signed unit square moves, with the loss tested on states between batches. Assume at least two zero-loss states. Then with total valuation cap L the exact batch width for connecting all zero states is
```
p^max(0,a−floor(L/2)).
```
Both the lower and upper bounds are independent of the number of rows.

**The cut lower bound.** In a given allocation let j<a be the smallest p-valuation of any nonzero cell, if such a cell exists. Pick its row. Since this row sums to a multiple of P, there must be another entry in that row with valuation j, in a distinct column. A column containing a cell of intensity x with v_p(x)=j has loss at least a−j: factor its multinomial into binomial(P,x) times the multinomial for the other cells, and v_p(binomial(P,x))=a−j. Hence the entire allocation costs at least 2(a−j). It follows that every cell of every allowed state is divisible by q=p^max(0,a−floor(L/2)). A batch of fewer than q unit squares changes each cell by absolute value less than q and therefore cannot change the state at all. This proof prices actual distinct columns, not twice the same occurrence.

**Matching upper bound.** A zero-loss state has one full cell per column, as P has only one base-p digit; row counts are thereby fixed. On complete wiring, any two such assignments are connected by exchanges of the owner rows of two columns. To see this, match the currently misassigned columns to their desired rows; the resulting directed multigraph on the rows is balanced, and each directed cycle can be repaired by transpositions. For each transposition, transfer the two columns in q-unit square batches. Only those columns become partial; each is split across only two rows, and each partial cell remains a multiple of q. So each column costs at most a−v_p(q) and the total is at most L. This proves exact attainability.

The cut argument works on sparse wiring too; the matching upper bound need not, because a required square may be absent. This isolates the difference between retaining the arithmetic two-column penalty and obtaining the necessary geometric move.
