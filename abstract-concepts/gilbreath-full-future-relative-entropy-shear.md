# Full-future Gilbreath phase KL is an exact geometric sum

The [minimal-window TV calculation](gilbreath-hidden-dyadic-clock-exact-rank-and-noise.md) and [finite-window entropy result](https://github.com/eliottcassidy2000/math/blob/303b10601f66e9707e6f0947dd69845c89025ca0/research/gilbreath_cap_two_forecast_entropy_phase_distance_and_positive_memory_20261214.md) leave open exactly how much additional information is in the whole future. For fair input parity there are closed forms, in **both** directions.

Let L_n be the infinite forecast law after n left-edge zeros in the iid cap-two model, with P(X odd)=1/2. Let q=P(X=2 | X even) in (0,1), λ=1−2q, and B=q λ log((1−q)/q). For any power of two s and n≥0, relative entropy in nats satisfies

    D(L_(n+s) || L_n) = 2^(-s) B,
    D(L_n || L_(n+s)) = 2^(-s) B / (1−2^(-s) λ).

The first number is exactly twice the relative entropy through lag s. The reverse direction need not equal the forward one, in contrast to the first distinguishing window. Both vanish at q=1/2. Near q=1/2 this gives a testing cost of order 2^s/(q−1/2)^2 independent conditional episodes, even with the entire future: the lower bound follows from product KL and Pinsker; for the matching upper bound use the observable minimal-window Bernoulli trials, whose informative gate probability is 2^(-s-1)q, then a Hoeffding test. The asymptotic holds uniformly for q near but different from 1/2.

## Keep the stopping mark; then invert the chart

Let J be the first odd input after the run. It is exactly the first output 1 and is geometric; the remaining outputs are conditionally independent fair bits. So relative entropy is the average over J of the relative entropy of the preceding divided-bit words alone. At fixed J=j, write μ=Bernoulli(q)^⊗j, S the nilpotent lower shift, and B0 the ordinary lower-triangular binomial matrix over F2. Vandermonde gives B_n = B0(I+S)^n, since entry (u,i) is C(n+u,u−i) mod 2. Hence, after undoing B_n, the two laws are μ and Aμ, where A=I+S^s. This is one shift forward but all subchain prefixes backward: A^(-1)=Σ_(h≥0)S^(hs).

For any invertible linear map F on this cube, D(Fμ || μ) = [E|FZ|−E|Z|] log((1−q)/q), by entropy invariance and the product likelihood. For A, sites i≥s increase their expected one count by qλ; earlier sites do not. Averaged over the first odd index, site i exists with probability 2^(-i-1), giving 2^(-s)B. In the reverse KL, undo A instead. At site i the row weight is 1+floor(i/s), giving increment (λ−λ^(1+floor(i/s)))/2. Sum over blocks of s consecutive i with the same floor, weighted by 2^(-i-1). The geometric sum gives the second formula. A direct numeric sum of the site increments through index 299 agreed with both closed forms to absolute error below 10^(-15) for 25 settings (five lags and five biases).

This is about a conditioned iid model, not actual primes, prime gap independence, or a stationary approximate HMM. The exact geometric law of the stop mark is indispensable to these closed forms.
