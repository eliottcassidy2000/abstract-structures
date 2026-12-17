# The prime {1,b} half-gap palette: an inverse-residue cutoff and a Pascal filter

The [sharp {1,3} case](https://github.com/eliottcassidy2000/math/blob/8081be5f6ef548490d9708f644fde704e98138b1/research/gilbreath-prime-one-three-palette-forced-apex-and-sharp-length.md) is an instance of a general two-register rule. Let b be an odd multiple of three, q the smallest prime not dividing b, and t the representative of b^(−1) modulo q in 1,…,q−1. On a strip of primes above q whose half-gaps are all 1 or b, the number n of gaps satisfies
```
n ≤ q−2              if t=1,
n ≤ 2q−1−t           if 2≤t≤q−1.
```
At the second bound, the position j of the unique 1, indexed from zero, must belong to [q−t,q−2]. This is an exact local ceiling, obtained before considering primes larger than q. At any length n≥2 the triangle apex is
```
b−1  if there is a 1 at position j and j is a binary submask of n−1;
0    otherwise.
```
This gives a general way to decide which apex values survive a little prime wheel, without iterating a large difference triangle.

## The missing residue fixes the two hot runs

Modulo 3 every hot gap (full gap 2b) holds the residue, and two cold gaps (full gap 2) force a zero. Thus there is at most one cold gap. Modulo q scale residues by the inverse of 2b, so hot gaps advance by 1 and a cold gap advances by t. Rotate the indices so the missing residue is q−1. Every prime address then lies in 0,…,q−2. Without a cold gap the maximum is q−2 steps.

If a cold gap runs from x to y≡x+t modulo q, the first hot run takes at most x steps and the second at most q−2−y. The total is therefore at most q−1+x−y, equal to q−1−t without wraparound and 2q−1−t with wraparound. A wrapping cold edge exists exactly when t≥2, and has x from q−t through q−2. Equality uses both entire surrounding hot segments so j=x. Conversely each such x realizes an allowed path in this projected wheel. The other primes below q divide b and admit both hot residues (choose the translation to avoid the two forbidden residues at each odd prime); the two-prime wheel also admits the whole even-offset tape.

The Pascal formula follows because the first integer difference row is (b−1) times adjacent XOR of the hot/cold bits, and all later rows stay in {0,b−1}. The all-hot tape has zero apex in positive depth; flipping its sole cold position matters precisely when the corresponding binomial coefficient is odd, equivalently a submask by expanding (1+X)^(n−1) in characteristic two.

## The first few distinct regimes

* b=3: q=5,t=2, n≤7 and the only maximal cold address is 3. The apex is zero at n=7.
* b=9: q=5,t=4, n≤5; maximal cold addresses 1,2,3 all give zero at n=5.
* b=15: q=7,t=1, n≤5. With one cold gap the addresses may be 0,…,4; the locally allowable apex is 28 at the ends and zero in the interior. An all-hot maximal tape also gives zero.
* b=27: q=5,t=3 gives the local ceiling 6 and cold addresses 2,3. At n=6 both give zero.

In the b=9 case every maximal tape is admissible for the full prime-tuple criterion, because the primes ≤6 have already been covered. The same applies to b=15. Under Dickson's conjecture each such translated tape occurs among consecutive primes infinitely often: give each omitted interior integer a different guard prime bigger than the full span, put the guards into the progression modulus, and apply the conjecture to the retained offsets. This is the familiar CRT guarding method also used for subsets in [Banks–Freiberg–Turnage-Butterbaugh](https://arxiv.org/abs/1311.7003). In general q<p≤n+1 can still remove maximal projected paths, so the local ceiling is not an all-b sharp prime bound. None of these are statements about the leading Gilbreath column.
