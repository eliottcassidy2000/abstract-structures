# Six fully readable columns already exist at odd primes q≥17

The [deep binary one-error optimum](https://github.com/eliottcassidy2000/abstract-structures/blob/af5be561286dc375c0d8bf7868222f6187d74b86/research/project03-one-error-deep-binary-times-large-odd-prime-exact-count.md) uses six distinct q-directions admitting every binary direction at the minimum height H=2^(k−2)q. Its proof uses positive slopes 3,…,8 and assumes q≥37. Signed slopes and coordinate exchange give the same six columns for every prime q≥17. Hence the exact budget (g+4)(q+1)+3g−9 holds for k≥3, q≥17, and q+1>2g−3, with g=3·2^(k−2), at the same sharp height. The parameter constraint for the lower proof is unchanged.

For j=3 or 4, fix a primitive binary class (u0,v0) mod 2^k. Take t≡q^(-1)(v0−ju0) mod 2^k with |t|≤2^(k−1). The two neighboring options for u≡u0 mod 2^k around −qt/j are at most 2^k away, and at least one is nonzero mod q because their difference is 2^k. This also holds if the target equals a lattice point, by using that point and one neighbor. Pick such u and put v=ju+qt, obtaining a primitive representative at both primes, of q-slope j. The bound is
```
|u| ≤ q·2^(k−1)/j + 2^k,   |v| ≤ j·2^k.
```
Both are ≤H whenever q≥17: the first inequality needs q≥4j/(j−2), the second q≥4j. Thus columns at slopes 3 and 4 are fully readable over the whole dyadic register. Changing sign on one coordinate or exchanging coordinates preserves the box height and permutes all binary projective classes. It therefore also works at slopes from {±3,±4,±1/3,±1/4} in F_q.

For q≥19 these eight slopes are distinct. The only possible collision between signed direct and inverse slopes would require q to divide one of 3²±1, 4²±1, or 3·4±1. The only such divisor at least 17 is q=17 from 4²+1. At 17 the signed orbit of 4 has size two, the signed orbit of 3 has size four, and they are disjoint. Thus at least six distinct full columns are available in the entire enlarged range. In the original construction assign its six omissions to any six of these columns. Neither the distance proof nor the counting lower bound depends on the particular slopes.

The same coordinate symmetries also give four fully readable columns at q=13 using j=3 alone; this does not by itself certify the six-column construction at 13. The result concerns the finite projective read budget, not the recurrence of a specific arithmetic ray.
