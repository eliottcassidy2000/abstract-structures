# Even both first and last crossing records on both edges can miss the next peak

Record, for every threshold, its first and last crossing depth on each of the two unsigned difference edges. Also preserve the first and last two raw gaps, the span, the complete ordered word modulo 8, and the old apex. These data do not determine the next right-edge cap in the wheel-admissible model.

Use the two positive gap tapes
```
13,37, 4,12,12,20
13,37,12, 4,12,20
```
Their right edges are (20,8,8,0,17,16) and (20,8,0,0,17,16). Their left edges are (13,24,9,16,1,16) and (13,24,1,16,1,16). A threshold hit first or last never distinguishes them: the changed right slot lies between 20 earlier and 17 later, and the changed left slot lies between 24 earlier and 16 later. The raw words differ by ±8 in their only changed sites, and share span 98 and apex 16.

Append 4 to each. The next right edges are
```
4,16,8,0,0,17,1
4,16,8,8,8,9,7
```
The maxima are 17 and 16, and the apices are 1 and 7. Multiplying all gaps and the append by one common primorial preserves all record equalities and makes the partial-sum patterns admissible for all primes: small primes see one residue and primes above the primorial cutoff see fewer points than residues (choose cutoff at least eight). Multiplying by an additional power of two gives any prescribed fixed common dyadic word precision.

Six gaps are minimal with the specified raw collars and span, since with at most five gaps there is at most one unseen raw coordinate, which the span recovers. This strengthens the *synthetic* crossing experiment relative to the [actual-prime last-crossing example](https://github.com/eliottcassidy2000/abstract-structures/blob/aea89cb1af7fbff0252a39c486b17ae0dc488bca/abstract-concepts/gilbreath-actual-prime-full-last-crossing-regeneration-collision.md): first and last, from both original edges, fail together. It does not claim genuine primes with the stronger record.
