# Adaptive reads cannot beat the all-spare Rule 126 envelope

For the fixed-offset **leading linearized** contact-read problem, adaptively choosing which depth to read does not improve the minimax radius, even if every available offset can be read. For e≥1 adversarial outliers on distinct physical readings, the optimum with at least 2e+4 reads is still

    K_e = r^(2e) G(0,1,6) = r^(2e−2) G(2,3,8).

This strengthens the fixed-bank plateau proved independently in [Gauss's exact certificate](https://github.com/eliottcassidy2000/math/blob/deaa55ca6945b724900f7ecedec4dbd24b113679/research/rule126-outlier-banks-all-spare-reads-saturate-at-one.md) and [our six minimal cores](https://github.com/eliottcassidy2000/abstract-structures/blob/543157aa805278b9019138c4717af9dd3bb0bf27/abstract-concepts/rule126-all-spare-read-plateau-six-minimal-cores.md).

## One shared transcript, even over the entire offset ray

A linearized law is a quadratic P(i), its target the leading coefficient. Good readings at nonnegative integer offset i can be perturbed by at most r^i. The [sharp three-point theorem](https://github.com/eliottcassidy2000/math/blob/51756038056b69ff9fe603df4976a88d392824a8/research/rule126-three-depth-optimal-weighted-spacing.md) gives the cheapest triple among all offsets at least 2e: its offsets are 2e,2e+1,2e+6 and cost K_e. Let P be the unique quadratic that takes values +r^i, −r^i, +r^i at these three sites, respectively. Its leading coefficient is K_e.

In fact |P(i)|≤r^i at **every** integer i≥2e. To see this, add any one proposed site to the three active sites. The quadratic maximization over the four independent strips has dual cost equal to the cheapest interpolation triple, by the [point-evaluation duality](https://github.com/eliottcassidy2000/math/blob/70872446d564dcce500d27fd0cb4dfcd59f2093f/research/rule126-optimal-one-spare-read-all-outliers.md). Its cost remains K_e. The optimum must saturate the three signs on the original active triple, since all three Lagrange weights are nonzero. Thus the optimum is still the same P, which must satisfy the extra strip. This works for every added site.

Now fix a transcript before the reader chooses any sites: give 0 for all i≥2e, +P(i) for 0≤i<e, and −P(i) for e≤i<2e. It is compatible with the law +P and also with −P, permitting at most e outliers in each case. Every possible adaptive path sees the same answers under both laws, including with randomized site selection. The two targets are ±K_e. For any reported number z, the average of its absolute errors against these two targets is at least K_e. The lower bound therefore applies both to deterministic worst-case error and to randomized worst-case expected absolute error. The known fixed one-spare bank attains the same radius.

The proof is for the adversarial **linearized** envelope, not the nonlinear contact law at arbitrary finite depth, and not for the actual errors of the Rule 126 orbit or any Rule 30 prize.
