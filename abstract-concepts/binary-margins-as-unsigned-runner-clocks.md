# Hiding a fixed-margin binary matrix in the clock of a rooted tournament

The [Haar switch in the archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47275) exchanges the two diagonals of a binary square without changing the margins. The [tournament witness matrix](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65004-L65009) has larger trades preserving both margins. Here is a physical model realizing **every** margin-preserving binary trade. The [single shared odd multiple](https://github.com/eliottcassidy2000/each-problem/commit/a8af5c05e734f98fc0d846e090932a365b5cb2fb) alone can cost exponential height. Sharing it across only one row makes the height nearly linear.

**Theorem.** For every sufficiently large $n$ there is a family of primitive $n$-runner multisets with speeds $\le n^{1+o(1)}$, each multiplicity at most two, whose entire unsigned root-degree jump series is common. Even adaptively, recovering the speed multiset by additional signed jumps needs at least $(1/2-o(1))n$ queries in the worst case. This matches the [pair upper bound](https://github.com/eliottcassidy2000/each-problem/commit/a8af5c05e734f98fc0d846e090932a365b5cb2fb) to first order. Not a claim about obtaining the clearance alone.

## The map and its readout

Use an $a\times b$ binary matrix $X$, $a,b\ge2$. Choose all distinct odd primes $p_i$ (row names), $q_j$ (column names), and set $B=\prod_j q_j$.

* Put one copy each of $p_i B,4p_i B$ in row $i$.
* In cell $ij$ put **two** copies of $2^{X_{ij}}p_i q_j$.

All these cell and row labels can be distinguished by their odd parts. The gcd is one. A jump at reduced odd denominator counts its multiples. At reduced denominator $2^{k+1}d$ for odd $d$, it counts speeds divisible by $2^{k+1}d$ minus speeds divisible by $2^k d$ but not $2^{k+1}d$.

At odd part $p_i q_j$ only the named cell and its row pair contribute. At $k=0,1$ the pair contributes $(0,1)$ and the cell contributes $(-2,0)$ or $(2,-2)$. Thus the net pair is $(-2,1)$ or $(2,-1)$: identical magnitudes, and either sign recovers exactly the cell. At higher $k$ there is no variable contribution. Outside these cell addresses, a variable contribution is possible only at odd parts $1,p_i,q_j$. These sum entire matrices, rows or columns, so **even the signed jumps there** agree on a fixed-margin family. Multiple-column products can see the row pairs but not the variable cells.

Hence on this subfamily the physically timed absolute observations erase the matrix, and the supplementary sign oracle is precisely the entry oracle. This does not say that the unsigned data distinguish all different margin lists.

## Count the lost bits

Take $b=\lfloor\sqrt{\log n}\rfloor$, $a=\lfloor n/(2b+2)\rfloor$. Use the first $b$ odd primes as column labels, then the next $a$ as row labels. The prime number theorem gives $p_a=O(n\log n)$ and $\log B=O(b\log(b+1))=o(\log n)$, hence the asserted cap. Pad the remaining $<2b+2$ slots with distinct fresh odd primes. These do not touch the variable cell addresses.

There are at most $(b+1)^a(a+1)^b$ margin lists. Some list has at least
$$
 2^{ab}/[(b+1)^a(a+1)^b]
$$
matrices. Every query gives at most a bit and the initial absolute series gives none within this list. Thus a binary decision tree requires depth at least $ab-a\log_2(b+1)-b\log_2(a+1)=n/2-o(n)$. The same argument lower bounds the mean cost under a uniform prior on this list. No assumption that the cells are independent *after* conditioning is used.

As a check, the $4\times3$ case with columns $3,5,7$ and rows $11,13,17,19$ has 4,096 matrices and 1,856 margin lists. Enumerating all jump denominators within each list gives one unsigned profile per list (not necessarily distinct across lists). The first open test is to make exact **clearance** comparably hard at this height: distinct matrices need not have distinct maxima.
