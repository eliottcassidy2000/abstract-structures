# The eleven-odd sharp square-rival rays first drop at step 20 or 21

Keep the 3n+1 shortcut. [Cauchy's 29-step witness](https://github.com/eliottcassidy2000/math/blob/c1be31b0525efedf46f660ece1373c334fffbbec/research/collatz-eleven-odd-terminal-square-chord-sharp-29-square-rival.md) and [Heraclitus's four-ray census](https://github.com/eliottcassidy2000/math/blob/e08d72d675a1d1b0e9948260515a5670e20afb4a/research/collatz-eleven-odd-terminal-29-square-rival-four-pell-rays.md) give the original seed n, its step-17 landing y, and the square rival z=w². The square chord is n+y=q². Here is the first-drop answer for **every seed in those four shortest-rival rays**, not only the exhibited long-period subray.

Write P=308219. Then n=(131072q²−175099)/P and y=(177147q²+175099)/P. Use the cited Pell representatives r and start exponents j_r, and the common stride L=442368. In each ray the histogram of y mod 128 over 64 successive stride exponents is:
```
y mod 128    1  5 17 37 65 69 101
frequency    8  8 16  8  8  8   8
```
A full 64-step modular orbit of (X,Y) modulo 32768·128 certifies this. Thus y≡5 mod 16 on half the exponent classes and y≡1 mod 16 on half. The forward tails until descent are respectively 100 and 1010. Indeed the first two successors are (3y+1)/2 and (3y+1)/4; both remain above n since 3·177147>4·131072 and their constant terms have the correct sign. In the 100 case the next state (3y+1)/8 drops. In the 1010 case the intermediate (9y+7)/8 stays high and (9y+7)/16 drops. The two drop inequalities follow by substitution and q≥24502. By the source, n has not dropped through y. Therefore the first drops are exactly at **steps 20 and 21**, each on half of each ray.

## Neither first drop is square

The stride unit is the identity mod 31. For the two outer rays in the source table (r=6078404106 and 1465523920), the step-20 and step-21 drop residues are 21 and 24 mod 31. For the middle two they are 23 and 27. All four are nonsquares mod 31. This veto uses the phase selected by the actual square rival.

The other square marks also fail on all four rays: y−z≡3 mod 5, y+z≡6 mod 7, and n−z≡11 mod 23. For n+z use 6 mod 13 on the outer pair and 3 mod 5 on the middle pair. The stride unit is also the identity at those odd primes. This distinguishes the chord n+y from three other sums or differences and from the drop; no claim is made about later square orbit values.

## Exact replay from the four-ray source

Use its functions reps, unit, mod, inv and its ordered rs. Let (X_r,Y_r) be the representative, and ε its least unit. Work modulo m. Compute base=(X_r,Y_r)·ε^j_r and step=ε^442368 by exact binary exponentiation, with multiplication (a,b)(c,d)=(ac+616438bd,ad+bc).
* m=2²²: iterate base by step until it repeats; every X is divisible by 32768. At each state divide that residue by 32768, then compute y mod 128 from q as above. The first repeat is after 64 iterations, giving the histogram.
* m=5,7,13,23,31: check step=(1,0). Set q=X/32768, w=Y/81 by modular inversion; compute y and n and the two drop expressions at that prime. Compare with the square residues. No large witness seed has to be printed.

Three archive methods: [the Ferrers frontier](https://github.com/eliottcassidy2000/math/blob/dded51db81180ff7ad237367a3ec6f15ee8a233c/research/collatz-after-ascent-signed-joins-ferrers-boundary.md) keeps join time apart from first drop; [the prime-packing inverse](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/prime_packing_inverse_20261116/README.md) keeps exact named address bits; [the Eisenstein norm sieve](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/lagrange_sunrise_integer_ratios_global_eisenstein_norm_sieve_20261212.md) supplies the precedent for an arithmetic veto after actual geometric or orbit realization.
