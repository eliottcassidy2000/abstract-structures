# Two collars, the full mod-8 word, and the old apex miss a genuine-prime exit

Consider the finite unsigned Gilbreath difference operator D on odd-prime half-gaps, D(x)_j=|x_(j+1)−x_j|. As a continuation state retain the first two and last two raw half-gaps, the complete ordered word modulo 8, its span, its unsigned apex, and its starting prime modulo 30. Supply the same next half-gap.

This state is **not** sufficient even on genuine consecutive primes. At starting primes 167483 and 1955633, the two respective half-gap words are
```
4,15,8,3,25, 2,7,5,1
4,15,8,3, 9,18,7,5,1
```
Both span 70 half-gap units, start at residue 23 mod 30, have old apex 1, and have identical indicated collars and mod-8 words. Appending the actual next half-gap, 2 in both cases, gives apices 0 and 2. In fact the first four entries and the last three entries already agree. The full consecutive-prime windows, including the appended step:
```
167483 167491 167521 167537 167543 167593 167597 167611 167621 167623 167627
1955633 1955641 1955671 1955687 1955693 1955711 1955747 1955761 1955771 1955773 1955777
```
A sieve through 1955777 verifies each consecutive window; repeated absolute differences give final parents (1,1) and (1,3). This is a test of a specified continuation state, not a claim about the exact 21-receipt bank or about the leading Gilbreath column starting at prime 2.

The exact repair is to keep the right-edge column of the difference triangle: if r_j is the last entry at level j before the append, set z_0 to the incoming half-gap and z_(j+1)=|z_j−r_j| in increasing level order. Then z is the new right-edge column. At this particular collision, the old apex agrees and the new pre-tip height differs: reading the new pre-tip height resolves it. If only its residue is retained, both new pre-tip heights are odd, so the final fold still needs an unsigned magnitude test. The same limitation motivates separating phase receipts from unsigned height receipts in the [height-seven replay](https://github.com/eliottcassidy2000/abstract-structures/blob/bd89f9f9af845879e1ecf28a3d7f3fac3331a054/research/gilbreath-unaligned-rule90-prime-rectangle-replay.md).
