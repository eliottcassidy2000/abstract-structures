# Third orbital layer of the anti-Burnside class defect

Use the [decorated winner chart and subgroup-mark formula](https://github.com/eliottcassidy2000/each-problem/commit/37b133123ae04dc6a78c2f00c809893bc39584f9). At n=2m+ε write I=4^binom(m,2)2^(εm)/m!, Q=Σ(1−1/c) over classes with stabilizer order c, N=#classes with c>1, and D=3Q/2−N. Write (m)_j for the falling factorial. Uniformly in ε∈{0,1},

    D = I 4^(-4m+12) 2^(-4ε) [(m)_6/24+(m)_5/20]
      + I 4^(-6m+24) 2^(-6ε) [91(m)_9/432+(m)_8/24+13(m)_7/224]
      + O(I m^22 4^(-8m)).

The first parenthesis extends the [leading term](https://github.com/eliottcassidy2000/each-problem/commit/9af97ce94993d6bad412760dbc8a96901b7bbbe8) by retaining the smaller quintuple contribution. The second is a full orbital layer. It is not the mass of elements of one cycle type.

## A linear functional on subgroup marks

For a finite group H let μ(1,H) be the subgroup-lattice Möbius value, and g(H) the number of generators (zero for noncyclic H). For H>1 put α(H)=g(H)/2+μ(1,H), and α(1)=0. For any stabilizer K of order c>1,
Σ_{H≤K} α(H)=(c−3)/2: the sum of the numbers of generators over nontrivial cyclic subgroups is c−1, and the nontrivial Möbius sum is −1. Dividing by c yields exactly the class contribution to D; for c=1 the sum is zero. Consequently the contribution of a subgroup type is α(H) times its ordinary weighted subgroup mark, with no inversion for individual centralizer counts. A subgroup that cannot preserve a chart has zero mark. In particular every C3 mark is annihilated even if its generator moves several triples.

Put r(H)=m−#vertex orbits. Each named H has mark I·4^(-edge orbit deficit)·2^(-εr(H)). Keep r≤6 for the expansion. If there are s moved sites, all nontrivial orbits are odd and at least 3, so s≤3r/2. The nontrivial orbit partitions with r≤6 are a triple, quintuple, two triples, seven, quintuple plus triple, or three triples. On a quintuple the transitive odd tournament group is C5. An order-15 action would normalize a Sylow 5 subgroup but the normalizer has order 20. On seven sites a regular winner tournament excludes a 5-cycle: either a fixed site wins against the entire 5-cycle or loses against it. Thus the group order divides 63, its Sylow 7 subgroup is normal, and the action lies in the order-21 odd normalizer of C7. The 5+3 type is the full C15 by coprime projection. On three triples any subdirect type is a line (zero α), one of the planes, or the full C3³.

The following table counts *named subgroups*, including planes whose individual stabilizer type would force additional symmetry. The pair-deficit column includes all m sites.

    H / actual orbits        named multiplicity         pair deficit      α
    C5                       (m)_5/20                    4m−12            1
    C3² on 3+3               (m)_6/72                    4m−12            3
    C7                       (m)_7/42                    6m−24            2
    C7:C3                    (m)_7/42                    6m−22            7
    C15 on 5+3               (m)_8/120                   6m−24            5
    plane relation wt 2     6(m)_9/1296                 6m−26            3
    plane relation wt 3     4(m)_9/1296                 6m−24            3
    C3³ on 3+3+3             (m)_9/1296                  6m−24          −27

For the three-triple rows, first make an unordered partition into triples. A plane relation is a vector up to nonzero scalar. In weight two it couples one pair in three joint orbits instead of one; in weight three every pair projects fully. The full cube has the same pair-orbit count as the weight-three planes but a different Möbius charge. Thus on support nine the coefficient is (18·16+12−27)/1296=91/432. For C7:C3 the proper nontrivial subgroups are one C7 and seven C3s, giving μ=7. The table's edge-orbit deficits were independently checked by closing the named permutation generators at m=17.

## Why higher orbit deficit is an exponentially smaller error

Let R10 be the weighted mass of elements moving at least ten sites. For k=10,11,12, an odd permutation with support size k has at most k−8 nontrivial cycles, so its edge-orbit deficit just against fixed sites is ≥8(m−k). For k≥13, the general bound k(2m−k−1)/3 follows from the ≥3 lengths of nonfixed pair orbits. Bounding the associated sum by m times the larger endpoint, using convexity of its logarithmic majorant, gives R10=O(I m^13 4^(-8m)). In any group having such an element the fraction of large elements is bounded below absolutely: if the moved union has size s≥16, mean support is ≥2s/3 and the support is at most s, so the fraction is at least (2s/3−9)/(s−9). Otherwise the group has order at most 15!. Hence only O(R10) classes have any such element.

In the remaining groups every element moves ≤9, so the moved union has size ≤13 by the same mean. If r≥8, there are O(m^13) named possibilities for the entire subgroup, each with chart fixed factor at most 4^(-8(m−13)) from the edges to fixed sites. The stabilizer has order at most 13!, so their unweighted class count is O(I m^13 4^(-8m)) too. These are all classes with r≥8. Subgroups with r≤6 move at most nine sites, so the absolute value of the truncated marked charge of any exceptional class is O(m^9); the full charge is bounded. This proves the stated remainder.

The cancellation is specific to the chart's whole-class anti-map question, not a claim about tournament Hamilton counts. See the archive's [cycle-overlap separation](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [finite difference-set orbit tests](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), and [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) for distinct examples of retaining the coordinates that a one-number count drops.
