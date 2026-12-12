# Two perpendicular seams: square orbits, marked multiplication, and closure

Let a matrix board have n rows and n columns. Put r(i)=n−1−i and let J be its permutation matrix. Mark the ports before folding.

## The small tiles really glue

The free chords of a tournament with a fixed directed spine on n+1 vertices are indexed by strict upper triangle cells: (i,j), i<j, gives chord (i,j+1). The corresponding inclusive triangle i≤j fits the spine on n+2 vertices by the rule (i,j)↦(i,j+2). Exactly the first n distance-two chords on that spine encode the main diagonal. Thus the two inclusive halves encode the whole binary board if and only if they agree on those n shared marks. They are two presentations, not necessarily two Hamiltonian-path presentations of one common underlying tournament. For the perpendicular seam, reverse the column labels and apply the same chart to AJ. This uses the anti-diagonal cells (i,r(i)) as the shared marks. Either labeled pair of complete tilings already reconstructs the entire board.

## What the two *folded reports* jointly miss

Now ask a different question: each fold forgets which side supplied a cell, recording the integer sum across its axis. The two reflections on cells are S(i,j)=(j,i) and T(i,j)=(r(j),r(i)); on matrices they act by transpose and J-transpose-J. Store A+S(A) and A+T(A), using an undoubled read on an axis.

The commuting reflections generate a Klein four action. A cell outside both diagonals sits in an orbit of size four: the fixed sets of S and T are the two axes, and their product fixes only the center when n is odd. On an orbit label the four values x, Sx, Tx, STx in that order. The two folded reports are the two row sums and two column sums of a 2×2 table. Their joint kernel is precisely the integral checkerboard (1,−1,−1,1). On either axis a single-cell report fixes the value. Thus:

- The exact rank deficit is floor((n−1)^2/4), one checkerboard per free orbit.
- For a **binary** board, ambiguity on a free orbit occurs exactly when all four reported pair sums equal one. Then its two possible tables are the two permutation matrices. Other feasible margins force the table. If h orbits have this ambiguous pattern there are exactly 2^h completions, and every bit is independent.
- Choose one representative raw cell per orbit only when its margins leave a choice. This is a minimal adaptive repair: h binary decisions are necessary and sufficient. No new bit is needed along either seam.

The two same-sized tilings themselves lose nothing. It is forgetting their side labels in *both* folded reports that loses these bits. This is the four-port version of retaining whichever marked mixed comparison will actually be needed.

## Multiplication is gluing; closing the seam is a separate operation

A board is a weighted bipartite correspondence between a source and target copy of the named ports. Stitch two boards along the middle shore and sum over paths; identity stitching gives AB, reflected stitching gives AJB. More generally record a separate permutation at every joint. Associativity for fixed joint labels is just associativity of the path sum. If each board is displayed in the reflected chart A↦AJ, a transport must be inserted: (AB)J=(AJ)J(BJ), not (AJ)(BJ). Writing the same relation in two charts does not itself rewire the physical joint.

Closing the result gives separate readings tr(A) and tr(JA): loops returning to the original port and loops returning to its reflected partner. A reflected middle joint differs from a straight joint by exactly A(J−I)B. With one oriented contrast v=e_i−e_{r(i)} per mirrored pair, J−I=−Σ vvᵀ, so the difference is a sum of at most floor(n/2) rank-one transfers, and the bound is sharp at A=B=I. The apparent division by two in the orthogonal projector (I−J)/2 is absent from this integral formula. The center port, when present, contributes nothing to the difference.

## A cover that keeps both readings composable

Over any ring store straight and reflected transport as two coefficients U+Vt, with t²=1 and t commuting with the matrix entries. The lift to two sheets is the block matrix [[U,V],[V,U]]. Multiplication gives straight component UU′+VV′ and reflected component UV′+VU′. Thus a path contributes to the return sheet according to the parity of reflected transitions. The sum/difference charts U+V and U−V are the even and odd readings familiar from [Bilu–Linial’s graph two-lifts](https://www.wisdom.weizmann.ac.il/~dinuri/courses/20-expanders/projects/bilu-linial.pdf). This model applies to arbitrary weighted directed correspondences; it need not produce a simple graph lift or a tournament after multiplication.

Over Z the two charts are not independent: their entries must agree mod 2. Conversely that condition is sufficient, by taking half their sum and difference. The lattice index is exactly 2 per matrix entry. This is another instance of the same rule: diagonalization simplifies the visible action but retains an integral overlap condition. The unweighted tournament charts are a storage model for the binary inputs; products naturally live in the larger semiring of weighted correspondences, not in the set of binary tournament tilings.

## Topological and arithmetic interpretation

At the graph level choose a straight/reflected mark per edge. A sheet relabeling at a vertex moves the mark to adjacent edges. On a connected graph these marks are determined up to such relabeling by one parity per cycle in a spanning-tree cycle basis: first remove marks from the tree by choosing sheets from the root outward, then the remaining marks are just the cycle returns. When gluing paths, local ports keep the twists; when closing, the return sees their parity. This separates a chart reflection from genuine global holonomy. For an arithmetic comparison it gives a test fixture: retain shared labels and the integral compatibility of the two sheets, not merely eigenvalues of split charts. It is not a construction of Frobenius over Spec Z.
