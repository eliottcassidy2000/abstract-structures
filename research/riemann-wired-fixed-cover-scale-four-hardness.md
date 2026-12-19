# A fixed cover makes parity easy but does not make the next digit easy

The [vacancy parity matching formula](https://github.com/eliottcassidy2000/math/blob/853cfa89583cd2a5af4e8de017cbd981c1cb57be/research/erdos-wired-cover-exact-vacancy-parity-matching.md) optimizes the scale-two vacancy charge on a fixed named cover. By contrast, minimizing just the scale-four summand of the [exact binary loss profile](https://github.com/eliottcassidy2000/math/blob/9cc439fd594abdce543677c1d739d1c7d1022c90/research/gauss-wired-prime-power-exact-worst-cover-excess.md) is already NP-hard at capacity 8, with ordinary feasibility guaranteed and the cover not only supplied but forced. This is the summand in that displayed profile, not a claim about each physical carry separately or about minimizing the full sum.

For capacity 8, with cover excess s and row vacancies b_i after placing the named elements, the scale-four summand is

    max(0, 2s − Σ_i floor((b_i+1)/4)).

Start from an Exact Cover by 3-Sets instance with m triples on 3q elements; assume every element occurs. For each triple make a distinct row with precisely those three available universe names plus four new private names. Every row now contains seven available names and is compulsory. Every legal assignment is feasible at the ordinary-flow level, since no row is eligible for more than seven named units and the filler legs are universal.

After the private names are placed, write l_i for the number of the triple's three names assigned to row i. Its vacancy is b_i=3−l_i. The floor in the scale-four expression is exactly 1 when l_i=0 and 0 otherwise. The largest number of rows unused by the triple names is therefore m−tau, where tau is the minimum cover size of the original universe by its triples. One inequality follows by taking the occupied rows of an assignment; the other follows by assigning through a minimum cover. The compulsory private names ensure this optimization does not choose or alter the actual named cover.

Two bookkeeping points make the reduction exact:
1. Take seven disjoint copies before introducing universal fillers. The total universe has 28m+21q names, a multiple of 7, and the cover excess of the forced board is s=3(m−q). The untruncated optimum of the scale-four summand would be 7tau−m−6q.
2. To keep the positive-part truncation inactive append m copies of a fixed auxiliary board. One auxiliary board consists of seven disjoint four-page triple books, each book having two common names and a distinct private leaf on each page; add four more private names per row exactly as above. Each book uses all its rows even for the triple names, and the auxiliary board has 28 rows and 154 names, hence excess 6 and zero empty triple rows. It adds exactly 12 to the untruncated summand, without offering a destination to any old name.

The resulting optimum is exactly 7tau+11m−6q>0. It is at most 11m+q iff tau=q, i.e. the original instance has an exact cover. All capacities are constant, all additions are polynomial in m, and the sum is checkable from an assignment, so the corresponding threshold question is NP-complete.

The combinatorial separation is between pairing leftover slots (scale two) and deciding which compulsory rows receive none of their three shared slots (scale four). The auxiliary books are used only to expose that second term, not as evidence about an Erdős extremal problem.

## Full-loss strengthening: a parity-surplus pad

The capacity-eight board above also reduces exact cover to minimizing the **whole** binary loss on a compulsory cover, after a different pad. Keep the same seven copies of the original board; replace the four-page-book pads by m copies of this auxiliary board: eight compulsory seven-name rows sharing one common name, with the other six names of each row private. It has 49 names, hence cover excess one. Regardless of which row gets its common name, the vacancies are seven ones and one zero. Thus each copy adds one to s, seven to the number o of odd vacancies, zero to the floor sum at D=4, and zero to that at D=8.

The scale-two summand is max(0,(s−o)/2), since all vacancy sizes sum to 7s. Originally s=3(m−q)≤3m. The padding shifts s−o by −6m, so the scale-two summand is now zero at *every* assignment. No vacancy anywhere exceeds three, so the scale-eight term is always s=4m−3q. The padded scale-four argument is strictly positive: at the optimum it equals 7tau+m−6q≥m+q, and all other assignments only increase it. Therefore the exact minimum of the full loss is

    7tau + 5m − 9q.

It is at most 5m−2q exactly when the input has an exact cover. This is stronger than the summand separation: the cover in the new instance is forced by private names, and scale two has already been made identically free. Neither choosing the actual cover nor trading off two variable digit costs is necessary for the hardness.
