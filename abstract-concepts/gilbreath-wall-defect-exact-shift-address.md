# Exact endpoint address for a wall-defect shift

Follow [the dyadic shell bound](gilbreath-unweighted-wall-defects-across-dyadic-shells.md) and [the wall-to-sign hockey-stick map](https://github.com/eliottcassidy2000/math/blob/864171575285bf0035b8d89dbd4116a36ede3949/research/gilbreath_weighted_wall_template_defects_hockey_stick_20261214.md). Address the defect of the depth-j wall bit by a=j+1. Let T have dyadic period q and let c_i be the actual mod-four prime-sign bits. The inverse-Pascal contribution of T is supported below q, so its integrated sign contribution is constant starting at q. For dyadic P≥q and i≥q within the observed range one has the exact identity
```
c_i XOR c_(i+P) = Σ_(a≥P) d_a binom(i,a−P) mod 2,
```
where d_a is the wall discrepancy at address a. Indeed a defect contributes binom(i,a) to c_i, and the P-shift XOR equals the P-th binary difference, lowering the binomial degree by P. Thus if the first address a_*≥P with d_(a_*)=1 satisfies a_*≥P+q, its first prime-sign mismatch after q is exactly at i=a_*−P. If a_*<P+q the new defect is already in the small initial band; no claim about the first post-q sign mismatch is needed for the scale bound.

Endpoint convention for the preceding shell card: observation of the absence of defects through address M gives periodicity of the **half-gap** bits to index M−1 and of the **prime-sign** bits to index M. This distinction changes the shell recurrence by at most an additive 1, absorbed in its constant. The identity above is stated with exact addresses.
