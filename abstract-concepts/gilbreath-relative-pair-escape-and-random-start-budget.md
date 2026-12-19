# A relational escape test for Gilbreath blocks and the limit of randomizing the start

The [Chase–Hunter–Tao inverse theorem](https://arxiv.org/html/2607.08712v1#S1.SS4) isolates long zero blocks and shallow {0,d} blocks, d>=2, under a height bound. This note gives an exact conditional test for those events and shows why the test alone cannot exclude the last bad block in a deterministic prime list. The [actual finite-view ambiguity](https://github.com/eliottcassidy2000/abstract-structures/blob/f877325114429d41f3853d46bf4caf15b5b36b25/abstract-concepts/gilbreath-actual-prime-adjacency-finite-view-ambiguity.md) is a different limitation: it keeps genuine primes but fixes residue precision.

## Escape from any set without consecutive heights

Expose the top-row half-gaps from left to right, with any random law. Fix a depth: after the necessary initial entries, every new row cell is obtained by feeding just the latest gap x through a succession of folds x -> |x-c|, where the creases depend only on previously exposed gaps. On adjacent integer inputs the output heights differ by exactly one, regardless of the past; each individual fold preserves that property.

Let p_j be the law of the next input conditional on the entire past. Pair its adjacent integer values as (0,1),(2,3),..., and define the paired mass A_j = sum_k min(p_j(2k),p_j(2k+1)). If the target height set contains no consecutive integers, each pair puts at least one endpoint outside it. Thus the conditional chance to escape is at least A_j. This holds for zero and for {0,d} with d>=2, including odd d; using output parity alone would not cover odd d. For a specified run of length L, with its predictable creases and target sets, the probability that the whole run survives and sum A_j>=T is at most exp(-T). Indeed the indicator of survival so far multiplied by exp(sum A_j so far) is a supermartingale, since (1-A_j)exp(A_j)<=1. The bound needs no independence between output cells.

## A hard budget on the actual deterministic list

Now choose one starting position uniformly from a finite bank of m actual prime windows (possibly already filtered by a wheel or by a carry chamber). Along *each realized path*, not just on average,

    sum A_j <= -sum log p_j(x_j) <= log m.

For the first inequality, A_j<=1-max_x p_j(x): in the pair containing a maximal atom, charge the smaller atom, and outside that pair charge at most all remaining mass. Also 1-p_j(x_j)<=-log p_j(x_j). The conditional probabilities telescope to the chance of the observed exact prefix, which is at least 1/m because the chosen start realizes it. Thus the conditional paired-mass test by itself can never get below the 1/m atom of one bad actual start and rule it out by this probability bound. Conditioning on a selected chamber changes m but not the argument.

There is an even simple pathwise form. If the realized prefix has multiplicity m_0 before the tested run, and multiplicity m_1 afterwards, the spend for that run is bounded by log(m_0/m_1). This makes explicit the tension: long exact histories that isolate one prime window exhaust the conditional comparison room. A useful proof needs a structural restriction that also acts on the last surviving window, or a stronger mixed-resolution estimate that keeps arithmetic information without disclosing the whole history. This is not a barrier to Gilbreath itself, nor a claim that random prime models fail.
