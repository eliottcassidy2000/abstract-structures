# The exact adaptive budget is 3t+2 for t≥2

For the full four-coordinate integral Chan–Pak terminal register, allow t≥2 wrong reports. On a sufficiently wide chain the optimum is **3t+2** adaptive probes without rereads. With s announced erasures it is **3t+2+s** at sufficient width. In particular three wrong reports take exactly **11** probes. The t=2 case is the [eight-read decoder](https://github.com/eliottcassidy2000/math/blob/c97df5d1031e754f58286b0301e357c00be8f042/research/nemenyi-chan-pak-eight-adaptive-reads-from-width-five.md); t=1 takes six with no erasures and six plus s with erasures at sufficient width. This does not settle minimal widths for t≥3, or Hamilton-count coverage.

Use the same concave one-mark banks as in [the one-report bracket](https://github.com/eliottcassidy2000/abstract-structures/blob/128c8fa70f18abf7fe001d85f23e54280c726245/concepts/marked-path-jet-comparison/chan-pak-terminal-all-lie-budgets-one-report-bracket.md). All even secants are distinct within the selected even bank and none coincide with an odd secant. We use only these geometric properties and a sufficiently large spare odd bank. The two-independent-constants adversary there gives the lower bound. For erasures, erase the first s requests in that adversary; for the upper bound, ignore flagged reports and use disjoint spares from a widened bank.

## Opening

Read even probes. If the first t+1 reports do not all fit a single integral even triple, keep going until a triple has t+2 agreements and use the previous decoder. The first t+1 were not all consistent with any such triple, so the later one has at least one miss, and the previous budget is already at most 3t+2 (including its zero-residual branch because 2t+4≤3t+2 for t≥2).

Otherwise stop the even opening after t+1 reports fitting a triple A, unique by noncollinearity. Any viable different even triple B matches one or two of those reports. It cannot have the same slopes as A. If B matches one even report, it is exhausted. If it matches two, it has at most one lie left. For a given slope pair at most one B even constant gives two hits, by uniqueness of the even secants.

## Odd batch and classification

Read 2t−1 distinct odd probes. From these, maintain the candidates extending A and those extending a B.
- An A extension must match at least t−1 of the odd reports. Its candidate constants are just repeated residual values after subtracting A's slopes.
- Every B candidate's odd triple misses at most one report. All viable B candidates therefore have the **same** odd triple: two distinct triples could not agree on at least 2t−3≥3 odd probes. Find the possible odd triple by interpolation and try the even constants matching an opening cell.
- If A and B both survive, an A extension matches at most **two** of the odd reports. Indeed a one-hit B has no lies left and can agree with an A extension on at most two odd points. A two-hit B has at most one lie left, and can agree with an A extension on at most **one** odd point since a second common odd point would equate an even and odd secant. In either case the claimed two-hit ceiling follows.

## Two final queries

If only A extensions remain, use two further odd probes and decode the unique strict majority residual among 2t+1. If only B extensions remain, use two even probes. Their common slopes are known, all one-hit constants are exhausted, and only the unique possible two-hit constant can still lie once. Equal residuals determine the constant; unequal residuals force the two-hit constant.

Coexistence is impossible for t≥4, since A would require t−1≥3 hits. For t=3 any surviving A has exactly two odd matches, hence has spent all three lies. If the B odd triple has one odd miss, its even constant is the unique two-hit one, also exhausted. If it has no odd miss, coexistence forces B to be one-hit: an A extension matches two truthfully reported odd cells, and a two-hit B would again equate the two secants. Thus all B candidates are exhausted in either case. A fresh generic odd probe separates the common B odd triple from all A extensions and separates all A extensions from one another. If it selects B, one even probe separates the remaining constants. A generic odd probe exists because only finitely many distinct odd triples are in contention and each pair forbids at most two points.

The clean branch uses (t+1)+(2t−1)+2=3t+2 reports. Both branches have finite probe banks selected within a sufficiently wide chain. No restriction on the magnitudes of false count reports is needed.
