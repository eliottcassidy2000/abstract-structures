# Bounded pools interpolate exactly between point and interval exit reads

On the shared-record wheel families of the [point versus interval theorem](https://github.com/eliottcassidy2000/math/blob/99b03db906923e81cb509b50153d0d1be393d029/research/gilbreath-exit-zero-query-cost-versus-memory.md), allow a query to name at most W possible appended gaps at once. It returns one bit: does any named append give zero? For each fixed tape width and collar specification in that theorem, and integer W≥1, the sharp adaptive recovery cost, even randomized with bounded error, is
```
Theta_n(B/W + log B).
```
The same order holds if every pool must be a contiguous interval of duration at most W on the scaled integer append grid. The cost counts pooled reports, not physical appends. No prime-realizability claim is made.

## Lower bound

The cited construction gives at least c_n B^d distinct exit states, d=n−2L−2≥1. An append is either a fixed zero on the whole affine record, or its yes set contains at most C_n B^(d−1) states: a nonconstant signed-sum form cuts out a rank-one slice. A pool containing any whole-record zero is uninformative. Every other pool has a yes set of size at most W C_n B^(d−1) by union bound. Along the deterministic reader's default path, answer yes to pools containing a whole-record zero and no otherwise. After t queries the fraction removed is at most O_n(tW/B), and at most one survivor can be guessed correctly. Under the uniform state distribution this bounds success for deterministic and, by averaging over their coins, randomized readers. Separately, a binary decision tree with t queries has at most 2^t leaves, so exact identification with bounded error under this distribution also needs Ω_n(log B). Adding the two lower bounds is valid up to a factor of two.

## Upper bound

Partition the O_n(B) possible scaled append coordinates into intervals of length at most W (truncate W to the size of the domain, if larger). Query all intervals. A yes interval contains at least one zero; split each such interval into halves and recursively inspect the positive branches. There are a fixed number 2^(n−1) of zeros, so at each depth at most twice that many queries are needed. This costs O_n(B/W+1+log(min(W,B))) and reconstructs the exact exit set, hence the predictive state. For W≥B the logarithmic lower bound remains active.

The transition sits at W of order B/log B: pools do not approach the logarithmic memory budget until they cover nearly the whole append domain. This is a quantitative version of the distinction between rebracketing available reports and changing what one physical probe actually reads.
