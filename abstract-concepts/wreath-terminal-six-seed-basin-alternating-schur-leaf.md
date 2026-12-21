# Six seeds in the symmetric-wreath terminal basin from eight factors onward

Take a complete nonabelian simple \(S\) with trivial Schur multiplier, not of simple PSL type and not isomorphic to \(A_n\). For example \(S=M_{11}\) ([ATLAS](https://brauer.maths.qmul.ac.uk/Atlas/v3/spor/M11/)). For \(n\ge8\) put \(D=S^n\) and \(W=D\rtimes S_n\) with the natural permutation action. Then **exactly six** finite group types reach \(W\) under ordinary Aut:
\[
 W,\quad D,\quad D\times C_2,\quad D\rtimes A_n,\quad
 (D\rtimes A_n)\times C_2,\quad D\rtimes 2.A_n.
\]
The last action factors through \(2.A_n\to A_n\). The five proper seeds hit in one step and have no predecessors. In particular the alternating double cover is one genuinely coupled leaf, not a second layer of the tree. This extends the [two- and three-factor classifications](https://github.com/eliottcassidy2000/math/blob/21e8b95904fdd6b1be4f8206c44806ef992afaad/research/hadamard-aut-triple-simple-wreath-terminal-five-seed-basin.md). The exceptional multiplier in degrees 6 and 7 is not covered.

## Lift the core, and force the action kernel to be central

Suppose \(Q=\operatorname{Aut}(G)\) is any of the six displayed types, identify its displayed \(D\), and put \(I=\operatorname{Inn}(G)\). Then \(I\) contains \(D\). For transitive permutation action, \(I\cap D\) is 1 or \(D\), because it is a normal subgroup of \(D\) invariant under the transitive permutations. If it were trivial, \(D\) would centralize \(I\), and as a normal subgroup would contribute non-PSL composition factors to the [central automorphism group](https://github.com/eliottcassidy2000/math/blob/173aabf25b764d45bff86fdcc6b0b2a0f6143923/research/hardy-mathieu-terminal-no-nilpotent-entry.md). The same argument individually on the simple coordinates covers the two types with trivial action.

The preimage of \(D\) in \(G\) is a central extension of \(D\) and splits, since \(D\) is perfect with trivial multiplier. Its derived subgroup is a normal lifted copy of \(D\), and we now denote that copy by \(D\). Let \(K=C_G(D)\). Then \(K/Z(G)\) embeds in \(C_Q(D)\), which has order at most two and is central in \(Q\). Consequently \(K\) is abelian. The action of \(G\) on \(K\) fixes both \(Z(G)\) and \(K/Z(G)\) pointwise. The group of such automorphisms embeds into the additive group \(\operatorname{Hom}(K/Z(G),Z(G))\), so the action is abelian and factors through \(G/(DK)\), the permutation image \(P\). This image is normal in the displayed permutation group of \(Q\), so it is \(1\), \(A_n\), or \(S_n\). In the first two cases it is perfect and the action on \(K\) is trivial. The third is possible only for \(Q=W\), where \(C_Q(D)=1\) already gives \(K=Z(G)\). Hence in all cases \(K=Z(G)\).

Write \(B=G/D\). Its central kernel over \(P\) is \(Z(G)\), and the composition factors of \(B\) do not include \(S\). Thus \(D\) is characteristic: every automorphic image of \(D\) projects trivially to \(B\), since a nontrivial normal image there would contribute \(S\) as a composition factor. This also verifies that \(D\) is characteristic in all six displayed candidates, by the same normal-image test.

## Which permutations lift?

The conjugation and quotient maps identify \(G\) with the pullback of \(\operatorname{Aut}(D)=W\to S_n\) along \(f:B\to P\le S_n\): the map is injective by the centerlessness of \(D\), and its sizes agree. Since \(D\) is characteristic, \(\operatorname{Aut}(G)\) consists precisely of pairs \((\alpha,\beta)\in W\times\operatorname{Aut}(B)\) satisfying \(f\beta=\operatorname{Ad}(\bar\alpha)f\), where \(\bar\alpha\) is the permutation of \(\alpha\). Such a pair acts on the pullback by conjugation on its \(W\)-coordinate and by \(\beta\) on its \(B\)-coordinate.

Every permutation lifts. For \(P=1\) this is automatic. For \(P=S_n\) use inner automorphisms of \(B\). For \(P=A_n\), any central extension by \(Z\) is the pushout of the universal central extension along a map from the multiplier to \(Z\). In these degrees the multiplier is \(C_2\); hence every automorphism induced by conjugation in \(S_n\) acts trivially on it, so it lifts via the universal cover, fixing \(Z\). For the alternating and symmetric multipliers use [Schur covers of symmetric and alternating groups, §2](https://web.math.ku.dk/~olsson/manus/BNOT-Schur_covers.pdf#page=2). Therefore every \(G\) under consideration has \(\operatorname{Aut}(G)\) surjecting onto \(W\). The five proper candidates all have smaller order than \(W\), except for \(D\rtimes 2.A_n\) and \((D\rtimes A_n)\times C_2\), which have the same order. These two are not isomorphic to \(W\): their center has order two whereas \(W\) is centerless. This excludes every predecessor of the five proper candidates, including the equal-order ones.

## The six possibilities

For \(\operatorname{Aut}(G)\cong W\) the above kernel \(\{\beta:f\beta=f\}\) must be trivial.

- If \(P=1\), \(B\) is abelian with trivial Aut, giving \(1,C_2\).
- If \(P=A_n\), any automorphism of \(Z\) fixing the image of the multiplier pointwise extends to the pushout. Inversion of \(Z\) always fixes that image, so \(Z\) has exponent at most two. Dimension at least two over \(\mathbb F_2\) would allow a nontrivial automorphism fixing the marked vector, so \(Z=1\) or \(C_2\). The resulting \(B\) are \(A_n,A_n\times C_2,2.A_n\). Their kernels really are trivial: an over-quotient automorphism fixes \(Z\) pointwise and differs from the identity by a homomorphism \(A_n\to Z\), which vanishes by perfection.
- If \(P=S_n\), any nonzero homomorphism \(S_n\to Z\) gives a nontrivial central automorphism fixing both the quotient and \(Z\), via \(b\mapsto b\phi(f(b))\). Thus \(Z\) has odd order. The central extension splits: both \(\operatorname{Ext}^1(C_2,Z)\) and \(\operatorname{Hom}(H_2(S_n,\mathbb Z),Z)\) vanish. Any nontrivial odd abelian direct factor \(Z\) has inversion, so \(Z=1\).

This establishes both directions, including completeness of \(W\) via the \(B=S_n\) pair test. The basin is decidable by finite isomorphism testing and has height one. It supplies neither a repeated-store operation nor an unrestricted halting result.

## Archive comparisons

- [Mac Lane pentagon on marked tournament transfers](https://github.com/eliottcassidy2000/math/blob/59c1381527ac1a07041fa374b896c88f038ee2f0/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md): keep the comparison isomorphisms on every overlap. The pullback pair equation is where compatibility lives, and the lift of an odd permutation must be proved there, not inferred from group orders.
- [Composite Pell phase cancellation](https://github.com/eliottcassidy2000/math/blob/34ade89e85facbca215dc2c61e57d041151203f1/research/heraclitus-erdos367-pell-composite-subgroup-exact-cosine-test.md): the prime content of the kernel determines which lifting constraints survive. Here a hypothetical odd central kernel above \(S_n\) has both of its relevant extension groups vanish, whereas the alternating \(C_2\)-class leaves a genuine double-cover leaf.
- [Zeckendorf stripe cuts in the Moore rule](https://github.com/eliottcassidy2000/math/blob/20f41e740373d66158a9cfeb8c616c115b5105cd/05-knowledge/results/moore_zeckendorf_color_cuts_20261203/README.md): a cut of the carried alphabet is only a projection. Similarly, the return label \(A_n\) alone identifies three distinct seeds, even though all have exactly the same next group. The central mark separates them before the Aut step, not afterward.
