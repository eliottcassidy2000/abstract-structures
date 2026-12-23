# The mixed 0/1 short-side boundary through modulus 13

Use short side m+1, with m≥3. All long-shore residue labels are 0 or 1. Complement precisely the 1-labeled columns; call their number S−, and call the number of 0-columns S+. Each resulting column is zero or all-but-one, and carries sign + or −. The adjusted row residues a_i have sum zero modulo m.

For a proposed signed total t mod m let w_i be the signed counts of active columns missing row i. Then w_i≡t−a_i and sum w_i≡(m+1)t−sum a_i≡t automatically. The realization condition is P=sum(w_i)_+≤S+ and N=sum(−w_i)_+≤S−. Indeed choose P active positive columns and N active negative columns and assign each missing entry directly; all other columns stay zero before undoing the complements. Conversely cancelling coincident opposite missing-row counts cannot increase either budget.

For each t start from residues r_i in [0,m−1]. One may choose only r_i or r_i−m, as any farther lift costs more in the same budget. For a fixed number of negative choices, taking the largest residues simultaneously minimizes both costs: a swap from choosing the smaller to choosing the larger lowers both. At total B=m(m−1)/2 mark the whole interval [N,B−P] of allowable S− for every such choice. Counting via a difference array and scanning its prefix gives complete coverage in these new exhaustive cases:
```
m                     10      11       12       13
adjusted histograms   16796   58786    208012   742900
budgets per histogram 46      56       67       79
failures                0       0        0        0
```
The m=9 replay reproduced all 4,862 histograms. Enumerate multiplicities for residues 0 through m−3; with rem slots left and sum sm already contributed, the multiplicity x of residue m−2 satisfies x≡sm+(m−1)rem mod m. This directly enumerates the last two bins without any duplicate or missed histograms. Cyclic shifting all labels changes the sum by one per step and partitions the complete histogram set into m-cycles, giving Catalan_m as an independent count.

## The all-zero extremizer also supports every mixed budget at every modulus

The familiar extremal adjusted histogram has one of every residue and one extra copy of a balancing residue a*. For all-positive budgets, the minimal required mass is B since P(t)=B+[t−a*]_m. For mixed budgets, fix t=a*: the residues w_i are then 0,0,1,…,m−1. With k largest flipped, the interval is
```
[k(k+1)/2, k(2m−k−1)/2],    k=0,…,m−1.
```
The first starts at 0, the last ends at B, and consecutive integer intervals touch or overlap, since for k≤m−2 the difference of the next lower endpoint and the previous upper endpoint is 1+k(k+2−m)≤1. Thus the worst all-zero histogram is not a counterexample when signs are mixed, even with t pinned. This does not classify the hardest mixed histogram or settle arbitrary interior columns.

Archive comparisons: the [Catalan cycle decoder](../abstract-concepts/catalan-cycle-decoder-dissociated-support.md) likewise removes a cyclic residue label before counting; the [affine simplex repair budget](../abstract-concepts/affine-simplex-product-sharp-multigain-repairs.md) distinguishes two resource charges from their sum; the [Pell allocation simplex](../abstract-concepts/coprime-period-banks-and-pell-allocation-simplex.md) similarly exposes an exact remaining allocation interval in a different model. The two-budget formulation and the m≤9 checks are Fermat's.
