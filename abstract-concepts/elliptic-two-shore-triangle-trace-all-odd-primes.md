# Two tournament shores extend the triangle trace to p≡1 mod 4

The [paired Paley triangle formula](https://github.com/eliottcassidy2000/abstract-structures/blob/54b41a106f53cbc2e916c2f1ad25a3c6d2e0d12b/abstract-concepts/elliptic-point-count-paley-switch-triangles.md) uses p≡3 mod 4 to make the signed character matrix skew. Here is a directed-triangle read that also works at p≡1 mod 4, without using a marked source to read the count.

Let C be the p×p matrix C_xy=χ(y−x), with zero diagonal. As before CᵀC=CCᵀ=pI−J for either parity. Take two disjoint shores of p vertices each, each carrying any regular tournament. For a finite sign word σ, define cross-arcs left-to-right by the signed matrix B_ε=diag(σ)C diag(σ)+εI for ε=±1. The diagonal term supplies the p matched cross-arcs where the character vanishes. This defines a tournament on 2p vertices; the only difference between its ε choices is those matched arcs.

The full signed scores are B_ε 1 on the left and −B_εᵀ1 on the right, since both internal tournaments are regular. Averaging the squared score energies over ε cancels the cross terms with the matching and leaves

    average energy = 2[p²−(Σσ)²]+2p.

For any tournament of size n, its directed-triangle count is n(n²−1)/24 minus one eighth of the squared signed score energy, by counting transitive triangles at their sources. Apply this twice, for σ=σ_+ and σ=σ_- where finite roots of f are assigned respectively +1 and −1. If T_+ and T_- are the ε-averaged triangle counts, then

    T_- − T_+ = r a_p

at every odd good prime, where r is the number of roots and a_p is the local elliptic trace. Thus four ordinary triangle counts on paired views suffice where p≡1 mod 4, and the r=0 sign obstruction still holds. This is a local trace read, not a rank or rational-point construction.

The method instantiates the atlas distinction between [a marked matrix half and a missing diagonal](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): here the missing diagonal is a whole named matching. Reversing its orientation gives a second view whose nuisance term cancels exactly, while the elliptic color imbalance survives in the paired triangle statistic.
