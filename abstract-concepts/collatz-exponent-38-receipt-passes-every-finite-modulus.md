# The first exempt Collatz exponent passes every finite modulus

The [cheap-gap surcharge](https://github.com/eliottcassidy2000/abstract-structures/blob/a757ef43a5d4ff16d3ff4150f5e7352b83a71a9a/abstract-concepts/collatz-square-mark-1440-false-pass-and-31-move-surcharge.md) leaves the candidate exponent word (2,1,2,3,38), with square-sum marks at the first and last edges. **For every modulus M, both square sums can simultaneously be made squares modulo M on that exact exponent cylinder.** This is not an actual square-mark pair.

## Exact labelled cylinder

The set of positive starts on the exponent word is x=102802074827449 + 140737488355328 j, j≥0. To recompute the residue, start with x=1 mod 2 and each time refine by the unique lift making the current numerator 3y+1 equal to 2^a mod 2^(a+1). The first and last sums are
```
S₁ = 179903630948036 + 246290604621824 j
S₂ =  32527218988728 +  44530220925414 j.
```
Write these A+Bj and C+Dj. Exact factorization gives
```
B = 2^45 · 7
D = 2 · 3^4 · 7^2 · 5609753203
|DA−BC| = 2^3 · 3^2 · 7 · 79 · 2595792973.
```

## Local proof

At 2 and 3 take j=2. Both sums have valuation 2 in the respective field and the units are 1 mod 8 or 1 mod 3 respectively. Thus the local roots are even at 2 and divisible by 3 at 3. At 7 take j=0; both sums are the nonzero square 2 mod 7. These are claims over the local integers by the usual unit square criterion.

For every other prime p use the conic `D t²−B u²=DA−BC` over F_p.
- If both coefficients and the right hand side are nonzero, the two relevant translates of the square sets have size (p+1)/2 each, so they intersect. Not both coordinates can be zero. A nonzero derivative lifts the solution to the p-adic integers and j is recovered using either unit slope.
- At 79 and 2595792973, the right side is zero, but BD has Euler test +1. The split conic has a solution with both coordinates nonzero, which lifts with a unit derivative.
- At 5609753203, D vanishes but C has Euler test +1. Choose a nonzero root of C mod p, choose t=1, and set j from the first sum using the unit B. Equivalently the conic has nonzero derivative in u, and lifts.

The factorizations and Euler tests can be replayed with trial division through √5609753203 and binary modular powering. For any finite M combine the local j and root residues by CRT (also include 2² and 3² to retain the root marks if they are not in M). Choose a nonnegative representative of j. It still realizes the exact five-exponent word, merely with both sums square modulo M. No finite-modulus exclusion can settle this word. The next test needs an integral argument: a generalized Pell norm with integral reconstruction and the marked root congruences.
