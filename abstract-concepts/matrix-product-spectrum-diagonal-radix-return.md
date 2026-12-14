# Diagonal radix digits on a shared spectral return

**Operation.** Replace one-coefficient-per-entry addressing by a combination of **cycle length** and **route multiplicity**. This extends the [single-cycle binary spine](https://github.com/eliottcassidy2000/math/blob/e35d278ffa50553c6ab94d49b352de4b0b1a29b0/research/binary_cells_optimal_single_cycle_spectral_spine_20261214.md) past its 0/−1 coefficient restriction, and the [one-hub product read](https://github.com/eliottcassidy2000/math/blob/f10064ce1310d248b624f4335d67046b376c35a3/research/fermat_one_hub_tournament_spectral_open_transfer_20261214.md) past one coefficient per output entry. All adjacency entries remain binary and the graph has no loops or digons.

## Direct binary board

For a t×k binary board M, make a directed chain L_0→⋯→L_(t−1). On the right, make a terminal R_0 and levels 1,…,k. Each level has two vertices except the top, which has one. Direct every vertex at level h≥2 to both vertices at h−1; each vertex at level 1 points to R_0. Fix one vertex at each level. From a level-h vertex there are exactly 2^(h−1) routes to R_0, each of length h. Insert one return edge R_0→L_0. For each M_ij=1 insert the edge from L_i to the marked right vertex at level j+1, with i,j starting at zero.

There are t+2k vertices. Deleting the return edge leaves a DAG; every cycle takes that edge and exactly one board entry. In the determinant expansion all nonempty cycle covers therefore consist of one cycle, with sign minus in det(I−zH). Thus
[
\det(I-zH)=1-\sum_{i,j}M_{ij}2^j z^{i+j+3}.
]
In the negative coefficient of z^(d+3), bit j is exactly M_(d−j),j when in range, and zero otherwise. There is no carry because each diagonal meets each column at most once. Knowing the dimensions and this one characteristic polynomial suffices; there are no labels to inspect at the receiver. An n×n board takes 3n vertices, or an arbitrary N-bit word can be reshaped and padded to use 2√(2N)+O(1) vertices. The order √N is optimal among unrestricted binary graph encodings by counting labeled graphs. This does not assert optimality of the leading constant.

## Product, retaining the original input layers

Take U binary a×q and V binary q×b. Keep the original three-layer graph with U and V as an **induced** subgraph. Put s=ceil(log₂(q+1)), B=2^s. Add the left chain of a vertices, with one edge from L_i to source i. Build the right gadget up through level h_max=1+s(b−1), with two vertices per level except at the top. Connect sink j to the marked vertex at level 1+sj, and add the one return edge. This costs exactly a+2+2s(b−1) extra vertices. All primitive routes from source i to sink j have length two and their number is (UV)_ij. The identity is now
[
\det(I-zH)=1-\sum_{i,j}(UV)_{ij}B^j z^{i+sj+6}.
]
For degree d+6, output-column j is digit j of the negative coefficient in radix B and is read at row i=d−sj when in range. Each digit is at most q<B. Transposing the full multiplication lets one use the cheaper of the two orientations. The saving is in graph vertices, not in total bits needed from the coefficients. In particular this is not a fast arithmetic algorithm for extracting the spectrum.

**Finite precision.** Reducing the integer polynomial modulo 2^h retains the lowest h bits of every coefficient. The direct read gives the first min(h,k) columns and cannot guarantee later ones. For nonempty product dimensions full uniform recovery requires h≥sb in this particular encoding: at any smaller precision a product supported in the last output column with value 2^(s−1) at one entry collides with zero. Such a product is realizable using that many middle vertices, since 2^(s−1)≤q. This is a controlled loss of positional data, not a semilinear Frobenius comparison.

**Checks.** The formula was compared with integer characteristic polynomials computed via exact power traces/Newton identities on 80 direct boards and 128 products (side dimensions 1 through 4). The all-size proof is the cycle decomposition, not those tests. These are oriented graphs, not single complete tournaments; applying a marked tournament measurement to the adjacency is a separate operation.
