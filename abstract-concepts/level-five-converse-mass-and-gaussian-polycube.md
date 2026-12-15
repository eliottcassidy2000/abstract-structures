# Level-five mass and the Gaussian-dressed polycube

There are two exact transfers in the [proof and five-site replay](https://github.com/eliottcassidy2000/math/blob/2dcc5b3bf3c1280633d6d753c4b3f169c046ad61/research/level-five-marked-tournament-mass-polycube-mrb.md).

- **Finite monodromy and converse.** Pass from S₅ isomorphism classes to A₅ components of the level-five orbifold cover. Preserve the stabilizer, because component mass is 10/|H|, not one. The familiar self-converse-to-distinct-pairs ratio at five is 4 for unweighted classes; it is 22/5 for this actual modular mass. The common center in SL₂ rescales both sides equally.
- **Continuous shape and discrete factorial.** A balanced d-arm polycube hull has volume Σ binom(d,k)h^k/k!. Gaussian mass times its top coefficient gives π^(n/2)/(n−2)! at d=n−2; the full finite arm volume gives a controlled approximation to the old MRB cross-ratio. The maximum of the factorial family is at 3, not the unit-ball maximum at 5.
- **Nontransfer.** The [Lean counterexample](https://github.com/cameronfreer/vc-simpler/blob/main/VCSimpler/FO/DecidableFirstOrderCounterexample.lean#L27-L40) has decidable consequences but no nonempty perfect pairwise nonisomorphic family. A finite orbit census and its masses do not automatically generalize to isomorphism separation of infinite models.
