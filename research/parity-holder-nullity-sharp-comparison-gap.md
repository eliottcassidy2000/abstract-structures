# The optimized Hölder gap costs at most one bit per missing type rank

The [principal-partition certificate](https://github.com/eliottcassidy2000/math/blob/9288985a5ecf6ff2863761ca927f6249c4bd9e0a/research/parity-gaussian-principal-partition-and-exact-holder.md) identifies when the optimized Hölder bound equals the true positive sign-code moment. When it is not exact, its additive loss is at most one bit per linear relation among distinct types. The one-bit constant is asymptotically sharp.

Aggregate parallel generator columns into h distinct nonzero types of rank r. Give type v the total cost a_v=−Σ_(i of type v) log z_i and set w_v=exp(−a_v). Internally a basis picks at most one row per type. If its total marginal at that type is p_v, Jensen for the perspective shows the cheapest split is proportional to −log z_i, with cost p_v log(1+exp(−a_v/p_v)). This split is realized by choosing the physical representative with those proportions whenever the type is selected. Thus the rank-partition optimum H can be evaluated on the simplified matroid with costs a_v.

The positive codeword enumerator Z equals

    Z = Π_v(1+w_v) · Pr(B∈C'),

where C' is the rank-r code on the h types, and B has independent Bernoulli coordinates with success probabilities w_v/(1+w_v)≤1/2. The Fourier expansion of the membership indicator gives

    Pr(B∈C') = 2^(−(h−r)) Σ_(u∈(C')^⊥) Π_(v:u_v=1) (1−w_v)/(1+w_v)
              ≥ 2^(−(h−r)).

On the other hand H≤Σ log(1+w_v), because each type marginal is at most one and its perspective cost increases with that marginal. Together with the Hölder inequality,

    0 ≤ H−log Z ≤ (h−r) log 2.

There is no factor depending on how many times a physical column is repeated. The only loss measured here is from the missing rank among genuine distinct types.

## One circuit comes arbitrarily close to one bit

Take h distinct types with their only relation the sum of all h types, represented for h≥3 by the h−1 coordinate vectors and their sum. Thus C' is the even-weight code. Give every type equal cost a>0, w=e^(−a). All bases omit one type, so equal marginals (h−1)/h minimize the cost by Jensen. Now

    H=(h−1)log(1+exp(−ah/(h−1))),
    log Z=h log(1+w)−log 2+log(1+((1−w)/(1+w))^h).

For fixed a, Taylor expansion gives gap tending to log 2−log(1+w)−a w/(1+w), i.e. log 2 minus the entropy (in nats) of a Bernoulli variable with probability w/(1+w). Let a tend to infinity after h tends to infinity: this approaches log 2. Taking disjoint unions yields the same sharp additive constant for any fixed nullity. The result is about the fidelity of a fractional certificate for random signs, not deterministic prime correlations.
