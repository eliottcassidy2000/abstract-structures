# Capacitated edge ownership: modular forest and prime guard

[Forest repair](https://github.com/eliottcassidy2000/each-problem/commit/4642ab8c803c20da5fc0449d36032d77a093e243); [FRACTRAN guard optimization](https://github.com/eliottcassidy2000/each-problem/commit/0bcef4e94b625495c4d45e623de52b6ff7b13f40).

For edge ownership with at most d edges per ticket, feasibility of given ticket counts t_v is exactly |E(S)|≤dΣ_(v∈S)t_v for every induced set. On forests the minimum total ticket count is exact using one bit per subtree: m_v=Σ child bits, bit_v=[m_v≡0 mod d], cost_v=ceil(m_v/d); sum cost_v. This controls a realizable bounded star factorization preserving exposed products.

The dual fixed-bank problem minimizes uniform capacity, giving D=max ceil(|E(S)|/|S|) by Hakimi/Hall. For guard primes, exponent caps b_i have usable bank product(b_i+1)−1, and descending total degree witnesses every monomial choice. Additional global primeness is not captured by this local bank: the first strict fixed-flag surcharge is n=5, D=1→2, present in 8,740 labeled partial orientations with prime completions.

Archive joins: Ferrers outage capacity, persistent port arity, regular equivariance surcharge, integral runner bank (linked in proof). This is a restricted circuit repair and FRACTRAN completion, not a general circuit lower bound or finite ordinary Aut theorem.
