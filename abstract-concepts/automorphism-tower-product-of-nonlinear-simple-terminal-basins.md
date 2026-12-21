# One-step product rigidity and decidable automorphism-tower basins

Let \(S=\prod_i S_i\) be a product of pairwise nonisomorphic nonabelian simple groups. Suppose each \(S_i\) is complete, has trivial Schur multiplier, and is not a simple projective special linear group. Then for every finite group \(G\) and finite nilpotent \(N\),

\[
  \operatorname{Aut}(G)\cong S\times N
  \quad\Longrightarrow\quad
  G\cong S\times L,\qquad L\text{ nilpotent},\quad
  \operatorname{Aut}(L)\cong N.
\]

Consequently the entire ordinary predecessor tree of \(S\) is the tree at \(1\), carried over by \(C_n\mapsto S\times C_n\). First-hit depths agree. This is a *product* terminal, not a finite menu of individual simple terminals.

## Proof

Identify \(Q=\operatorname{Aut}(G)\) with \(S\times N\) and let \(I=\operatorname{Inn}(G)\lhd Q\). For each simple coordinate, \(\pi_i(I)\) is normal in \(S_i\). If it is trivial, \(S_i\) centralizes \(I\). It is then a direct factor of \(C_Q(I)\), because it is a direct factor of \(Q\) and the centralizer contains it. But the central automorphism group \(C_Q(I)\) has only simple PSL groups as nonabelian composition factors, by the [finite-ring adjoint-group argument](https://github.com/eliottcassidy2000/math/blob/173aabf25b764d45bff86fdcc6b0b2a0f6143923/research/hardy-mathieu-terminal-no-nilpotent-entry.md). Contradiction.

Therefore \(\pi_i(I)=S_i\) in every coordinate. For a fixed \(i\), the commutators of \(I\) with the embedded \(S_i\) lie in \(I\cap S_i\) by normality of both factors and project onto \([S_i,S_i]=S_i\). Hence \(S_i\subseteq I\); in particular, no diagonal synchronization of the simple coordinates is possible. Thus \(I=S\times N'\) for some \(N'\le N\), and \(G/Z(G)\cong S\times N'\).

The preimage of \(S\) in \(G\) is a central extension by \(Z(G)\). The direct product \(S\) is perfect and has trivial Schur multiplier (there are no cross terms from abelianizations). The extension splits: for a perfect group, the universal coefficient theorem identifies its classes of central extensions by an abelian group with homomorphisms from its Schur multiplier. Its derived subgroup is the lifted copy of \(S\) and is normal in \(G\). A normal complete subgroup is a direct factor, by removing the inner action of each conjugating element. We get \(G=S\times L\), where \(L/Z(L)\cong N'\), so \(L\) is nilpotent. The factors are characteristic: the individual \(S_i\) are the nonabelian minimal normal subgroups and have distinct types; \(L\) is their common centralizer. It follows that \(\operatorname{Aut}(G)\cong S\times\operatorname{Aut}(L)\). Likewise \(N\) is the common centralizer of the nonabelian minimal normal subgroups of \(Q\), proving \(\operatorname{Aut}(L)\cong N\).

Apply this lemma backwards at each finite step from \(S\), then apply the [trivial-terminal classification](https://github.com/eliottcassidy2000/math/blob/d627b96ef86db98f157a5c3d8d748d217ee4b951/research/erdos-aut-trivial-terminal-full-predecessor-tree.md#the-mathieu-terminal-has-exactly-the-same-tree). Conversely direct attachment of \(S\) preserves all those first-hit times. This gives a decision procedure for each fixed \(S\), and for a finite menu of such products. It does not decide the basin of an arbitrary complete terminal, or the original unrestricted stabilization question.

For example [ATLAS \(M_{11}\)](https://brauer.maths.qmul.ac.uk/Atlas/v3/spor/M11/) and [ATLAS \(M_{23}\)](https://brauer.maths.qmul.ac.uk/Atlas/v3/spor/M23/) give the terminal \(M_{11}\times M_{23}\). To rule out PSL for \(M_{23}\) just by order, the defining-characteristic part of \(|\operatorname{PSL}_d(q)|\) is \(q^{d(d-1)/2}\), whereas the maximal prime valuation of \(|M_{23}|\) is 7 (at 2), with all others at most 2. Dimensions at least 5 are impossible; dimension 4 forces \(q=2\), dimension 3 forces \(q\in\{2,4\}\), and dimension 2 has \(q\le128\) and order less than \(128^3<|M_{23}|\). For \(M_{11}\) the same check uses maximal valuation 4, forcing dimension at most 3 and \(q\le16\) in dimension 2.

## Archive comparisons and next test

- [Prime-only aliquot versus Chan–Pak](https://github.com/eliottcassidy2000/math/blob/7c433e7384ce375cd7c37f6e5f53b63ed7d803e7/05-knowledge/results/prime_untouchable_chanpak_equivalence_test_20261204/README.md): the old atom reduction distinguishes a menu of individual prime cases from the ordered join. Here the new lemma certifies the *actual* product operation, and the commutator test forbids a coupled factor that is only visible jointly.
- [Reciprocal Golay Rule 90 clocks](https://github.com/eliottcassidy2000/math/blob/04b2e85850c167fb0d19543398f45e440e0cad84/research/heraclitus_first_42_rule90_golay_centroid_clock.md): the two projected cyclic seams exist but cannot be identified as one shift on the full tape. This cautions against inferring independence from projections; in the group proof it is normality and the axis commutators that promote projections to actual factors.
- [Tetrahedron to Petersen phase quotient](https://github.com/eliottcassidy2000/math/blob/03da623a9d5f638fcf1dd2486cdb1cc8196876ba/research/hadamard-tournament-phase-quotient-cube-petersen-factorization.md): marked projection can leave a genuine bit invisible at the base. The covering analogy points to the exact place where a terminal might keep extra history: a nontrivial central extension class or an outer action, both excluded in the theorem.

The next coupled test could use a terminal with repeated isomorphic components acted on by a nontrivial permutation group, or a terminal whose simple core has a nontrivial multiplier. Merely adding more distinct Mathieu factors does not produce a new computational branch.
