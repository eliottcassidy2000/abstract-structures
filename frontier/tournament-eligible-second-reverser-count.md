# How many second reverser marks are compatible?

Fix an involution s of 2m or 2m+1 labelled vertices with at most one fixed point. Count involutions t of that same type such that some tournament has both s and t as reversers, including t=s. The preceding odd-product criterion reduces this to ord(st) odd.

Draw the s-matching and t-matching in different colors, retaining doubled edges. For even order, their union consists of alternating cycles of length 2l, on which st has two l-cycles. Hence each l is odd. On a specified set of l named s-edges the number of possible one-cycle completions is 2^(l-1)(l-1)!: order the blocks around a cycle, choose one orientation for each, and identify total reversal. This includes a doubled edge at l=1. Labelled set construction gives

  N_even(m) = m! [z^m] exp(sum_{l odd} 2^(l-1) z^l/l)
            = m! [z^m] ((1+2z)/(1-2z))^(1/4).

In odd order the union also has one alternating path, allowing the singleton when the fixed points coincide. Its first vertex is the s-fixed vertex. A path on l named s-edges is a linear order of those edges with an orientation on each: 2^l l! completions. The product acts as a single (2l+1)-cycle on this path, always allowed. Thus

  N_odd(m) = m! [z^m] (1-2z)^(-1) ((1+2z)/(1-2z))^(1/4).

Direct enumeration through n=11 yields 1,1,3,1,13,9,87,33,729,465,7755 for n=1,...,11. This counts eligible second marks, not their unequal incidence weights on tournaments; those are given by the dihedral orbit law.

Using the binomial coefficient asymptotic (or singularity analysis at z=1/2), the eligible fraction is asymptotic to C m^(-1/4) at even order and 2C m^(-1/4) at odd order, where C=2^(1/4) sqrt(pi)/Gamma(1/4). The z=-1/2 branch has coefficient order 2^m m^(-5/4) in both cases, lower than the positive branch. The denominators are (2m-1)!! and (2m+1)!! respectively. The odd fixed-center path thus doubles the leading compatible fraction, even though both fractions vanish.
