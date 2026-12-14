# The late-corridor cubic saving lies in a narrower interval

The [universal offline weighted dual](https://github.com/eliottcassidy2000/math/blob/06bf374cf9cc509624b2dea24534ab43a4551484/research/gilbreath_anchor_bank_weighted_cubic_lower_bound_20261214.md) charges an extra singleton incidence because an anchor may coincide with a target. In the [strictly pre-corridor bank](gilbreath-pre-corridor-anchor-collision-matching.md), nontrivial gcd is always proper, so **remove** that charge. This gives a sharper lower bound on bank size in the late model.

Let x=P^(1/3), m the eligible prime count through the square root of the corridor ceiling, and h the eligible count through x. Keep the wheel fixed and the late corridor width o(log P). Put
`w(p)=clip_[0,1](2/3 + log(p/x)/u)`
for one fixed u>0. Every product anchor strictly below P has total weight at most two. Indeed at most two positive factors cost at most two by clipping. With three positive factors, their product is <x³ so their three unclipped weights sum to less than two; clipping at one only decreases this. Four positive factors are impossible for sufficiently large P: each exceeds x exp(−2u/3), so the product of four exceeds x³ once x>exp(8u/3).

Each eligible prime must be covered at least once, hence a bank of size B has 2B≥Σw. The prime number theorem on this fixed normalized scale gives deficit
`Σ(1−w)=(D(u)+o(1))h,   D(u)=(exp(u/3)−exp(−2u/3))/u.`
Indeed for 0<t<1 the set with w(p)<t lies below x·exp(u(t−2/3)); integrate the normalized prime count over t. This is the same weighted profile as the universal dual but with **row budget two**, not three and no singleton charge. Thus B≥m/2−(D(u)/2+o(1))h. For example u=2 gives D(2)/2 about 0.4210; optimizing u gives about 0.42072.

The [mixed plus small-only triple construction](gilbreath-pre-corridor-anchor-cubic-leftover-savings.md) gives the other side. For S=m/2−B_opt,
`0.396850… ≤ liminf S/h ≤ limsup S/h ≤ 0.42072… .`
In particular this improves the unweighted upper bound 1/2 on the saving without pretending the limiting coefficient is known. A fixed-modulus wheel only removes finitely many initial primes from the asymptotics. This is about covering every eligible small factor before a late corridor, not the universal distinct-incidence model or covering only the realized composite addresses. It does not establish the all-depth prime wall.
