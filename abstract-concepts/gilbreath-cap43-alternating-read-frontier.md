# Gilbreath: the cap-43 frontier at 299,903

Use the [earlier-feeder proof](https://github.com/eliottcassidy2000/abstract-structures/blob/1c44557060eccea48abed03c908c444bd58e3748/abstract-concepts/gilbreath-earlier-feeder-cut-1882-reads.md). Reduce the hypothesis from cap 64 to cap 43, independently verified on every actual half-gap used below by sieving consecutive odd primes up to 354,323. Under arbitrary substitutions still respecting cap 43 and the retained launch bits, the following boxes have protected leading apices.

| Feeder | Alternating reads | Unread tail | Total appends | Last prime | Final clock |
|---:|---:|---:|---:|---:|---:|
| 3642 | 1821 | 358 | 4000 | 350179 | 25942 |
| 3882 | 1941 | 342 | 4224 | 352973 | 25970 |
| 4000 | 2000 | 332 | 4332 | 354323 | 25912 |

To replay, replace H=64 by H=43 and at an observed launch with bit v set the top bound to H−((H xor v) mod 2), rather than H−v (the latter assumes even H). Run the calendar from h=H to 2, with the same S=25978 and the same known-phase test. The original old edge has height at most six and is unchanged. Every observed prefix passes its own apex test; the final common moving clock protects each unread column.

Starting the original cap-64 tail before the usual clock zero alone does not improve its width: starting at moving time −4008, the first erosion moves from 228 to −3780, but erosion of height 63 is still at 12108, blocked by the same late feeder band. Thus the cap change, not extra early clock time, explains these gains. This is a finite robust certificate with a stronger cap hypothesis, not indefinite wall renewal.
