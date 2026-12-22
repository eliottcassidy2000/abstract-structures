# Minimal Legendre compiler: two lower ranks

[Proof and exact full-expanded-matrix census](https://github.com/eliottcassidy2000/math/blob/84e30cfd75edc768d12ebdc042d7ef28d0fac158/research/gauss-project03-sharp-twin-compiler-two-lower-rank-layers.md), 2026-12-22. Sharp all-doubleton compiler with G=[[C,U],[U^T,I_k]], B=G^-1, t target, k=nullity C, h=t+k, 2h named primes. Branch rigid R has dimension h-rank G[R,R], with full support iff every rigid coordinate survives on ker G[R,R].

For independent R, m=h+number of outside quotient coordinates neighboring R, a=number neighboring R exactly once. Codimension-one count 2^h-1-m; codimension-two count [h choose 2]_2-m(2^(h-1)-1)+binom(m,2)-a. The last subtraction is precisely a triple of named forbidden forms summing to zero. Partners enter first derivative as independent-set inclusion/avoidance reads.

Rank-one branches cannot be full support. Rank-two new branches: target complete tripartite with all three parts nonempty or bipartite with both >=2, plus isolates; OR two partner coordinates whose target rows are 00 or 11, some 11, with independent target subset. This is earlier partner activation than the alternating quadrupleton model. Summing gives the exact first two lower rank layers at the minimal prime budget.

Archive:
- [Codimension-two tame conductor Plücker](https://github.com/eliottcassidy2000/math/commit/110dd8781106fbc1574297be26c3f21b9688f0a7).
- [Complete tripartite co-conflict root factorization](https://github.com/eliottcassidy2000/math/commit/816c035b7e0a53f8e20eb2af1da7c0484ae10e6d).
- [March fifth-moment tournament hierarchy](https://github.com/eliottcassidy2000/math/commit/6c592ecdde982a36bca03cb50fe99293ce3f8ee4).
- [Erdős twin-blowup theorem](https://github.com/eliottcassidy2000/math/blob/2e8b8895df996418a66011fa587fa3dd2a8a3283/research/erdos-project03-twin-blowup-maximal-inertia-rank-independent-set-compiler.md).
Finite field graph compiler, not global shtuka.
