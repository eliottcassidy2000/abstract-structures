# All possible dyadic terminal-bank frequencies form a finite flow polytope

[The partial-bank balance laws](https://github.com/eliottcassidy2000/abstract-structures/blob/4482b279bda8c0c4d0cb8bf5e56eb75df51aa2e5/abstract-concepts/gilbreath-partial-bank-conservation-dimensions.md) determine the bounded signed sums of k terminal bits on a sliding dyadic window. They also give the *complete* constraints on possible limiting frequencies for arbitrary residue-sign tapes. This is a discrete counterpart to [Hardy's loss of information under cell summaries](https://github.com/eliottcassidy2000/abstract-structures/blob/dd3786723ab44b3a7eb8bcb9551731ad6f48ca85/abstract-concepts/gilbreath-cell-moments-do-not-locate-tail-zero.md), not a comparison theorem for the Gaussian kernel or an asymptotic result on primes.

## The exact finite quotient

Let B be the next power of two at least k and divide the dyadic gap count n. The k−1 visible pool characters span the binary cyclic code C=(1+x)^(B−k+1) modulo x^B−1. Quotient the B binary pool signs by their common invisible subgroup C-perp. This gives 2^(k−1) states. Rotation preserves that subgroup, and flipping a specified coordinate descends as a translation. Hence each quotient state has two outgoing named edges: move by ordinary rotation R on E=+ and by the signed rotation S on E=−. The actual k-bit readout labels the edge bijectively: E names the step and, after accounting for known E signs, its k−1 other bits name the quotient state.

Every finite path in this graph is realizable. Pick initial lane products above its start vertex and choose each new sign to give the required E. Conversely, any tape gives a path. Each individual closed quotient walk can even be realized at its *exact* edge frequencies by a periodic sign tape: repeat its E word; on the underlying n-sign window each prescribed step is an invertible signed rotation, so the full state cycles after finitely many repetitions.

The graph is strongly connected. For a finite tape, imbalance between incoming and outgoing frequencies on any vertex is accounted for by its start and end. In the limit, edge frequencies are therefore a nonnegative circulation of total mass one. Conversely decompose any such circulation into directed cycles. By concatenating long repetitions of the cycles and short connecting paths, approach the desired frequencies by genuine finite tapes. Thus the polytope is exactly the nonnegative solution set of those simple flow equations. Its extreme points are the uniform edge laws of directed simple cycles, each periodic-realizable. This gives the same dimension of exact linear constraints as the potential proof, and shows that there are no further restrictions on limits beyond flow and nonnegativity for arbitrary tapes.

## A sharp eight-sign obstruction to using only the first two reads

For n=4, repeat the period-eight tape
```
−,+,−,+,+,+,+,+
```
The pair of terminal signs (E,U) is exactly uniform on its four possibilities over a period. Nevertheless, the third sign V is completely determined by them: it is negative exactly when both E and U are negative. Replay with E=s_i s_(i+4), U=s_(i+1)s_(i+2)s_(i+3)s_(i+4), V=s_(i+2)s_(i+4). The full three-bit law is at TV 1/2 from uniform, the largest possible when the first two bits are uniform. No smaller period can do this: uniform first pairs force the period to be divisible by four, and period four forces E=+ everywhere.

More generally, with exact uniform (E,U), the four conditional means of V, ordered ++,+−,−+,−−, range over precisely (a,b,b,−b) with a,b∈[−1,1] in limiting tapes. The negative-slice V balance and the cross-slice ledger force that form; those are all remaining linear restrictions by the flow theorem, so nonnegative frequencies suffice. Actual prime signs obey the flow constraints; their realizable asymptotic frequencies need not fill this synthetic polytope.
