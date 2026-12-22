# Gilbreath apex source support versus binary rung

Formal source polynomial of length N has coefficient signs times binomial weights and may omit sites. A nonzero apex vanishing to order three at z=1 has exact minimum support: 4 if N is a power of two >=4; 4 for two adjacent binary set bits (N=3B); 6 for two separated binary bits (N=A+B, A>=4B); 2^popcount(N) for popcount>=3. Here the source model and normalization are those of the linked proof; not an arbitrary polynomial sparsity claim. The decisive tests are the endpoint coefficient and the quadratic (i-A)(i-B) on the remaining sites. Dyadic signed compilers attain these bounds.

[Proof and constructions](https://github.com/eliottcassidy2000/math/commit/bcf0efd06934264eb21355a59b600643e5292ae7). Fourth-order fixed-row examples sharpen this: [Shannon fixed row dilation](https://github.com/eliottcassidy2000/math/commit/5a770f04a05bc399e60d5d2ed1fdd3bf1e091ddd); [Euler N=6 exclusion](https://github.com/eliottcassidy2000/math/commit/f337f813ca773c449e1cd304ae38d36c72ab8c53). This is an exact finite source budget, not a prime adjacency theorem.

Cross-topic dictionary: binary digit support -> Lucas parity; marked signed source -> hidden difference register; vanishing moments -> arithmetic tensor observer; sparse coefficient obstruction -> integral rather than real compatibility.
