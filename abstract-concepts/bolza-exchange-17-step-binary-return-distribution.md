# A binary compiler counts every shortest odd cycle of the 953 Bolza exchange graph

Use the [five-center exchange graph](https://github.com/eliottcassidy2000/math/blob/dc87143a0f7996b4298758583f3e7405396652e8/research/ramanujan-bolza-953-cover-exchange-seven-components-odd-girth17.md), with base cover D={0,3,373,580,950}, generated scalar a=441 of order 68, and a^17=442 in its scalar stabilizer. The seven components each have 17 quotient layers of 953 covers. In the positive direction the four available translations are B={±3,±373}. Consider 17 consecutive positive steps.

**Exact count.** Of the 4^17 labeled paths from any cover, 18,027,144 return to it, and 18,027,145 reach each other cover of its layer. Thus there are **17,179,868,232 distinct 17-cycles per component**, or **120,259,077,624 in all**. Cycles are counted without a marked start or direction. These are wheel-cover cycles, not prime runs.

## Binary proof

Put p=953 and c=376. A choice in B is uniquely (±376±370)/2 because the four expressions are ±373 and ±3. Also 370=442·376 mod p. The translation accumulated in 17 positive steps is therefore a sum of 34 independent signed half-terms, whose underlying multipliers up to sign are c a^j for 0≤j<34. Indeed the second term at height j has the extra factor a^17. The orientation convention for group multiplication can reverse the order of the positions without changing the set of sums.

Direct exponentiation gives a^19=2 mod p. Since gcd(19,68)=1, 2 is also a generator; its first 34 powers are a full set of representatives up to sign, and 2^34=−1 mod p. Absorb each representative's sign into its freely chosen bit. The accumulated translation is now distributed exactly as
```
c [sum_(j=0)^33 e_j 2^j − (2^34−1)/2] = c(N+1) mod 953,
0 ≤ N < 2^34,   e_j∈{0,1}.
```
The last equality holds in the field; the half denotes multiplication by the field inverse of 2. Thus the paths correspond bijectively to the positive integers 1 through 2^34 before reduction, and this interval's length is −1 modulo 953. The zero residue occurs once fewer than every other residue. The same argument works at any start by the affine action.

A length-17 odd cycle projects to steps ±1 on the quotient cycle C17. Their signed sum is an odd multiple of 17 and must be ±17, so each such cycle has a unique positive orientation and exactly 17 choices of start. All positive closed paths of length 17 are simple, since each quotient layer occurs once before return. Multiply the return count by 17·953 and divide by 17 to get the per-component count.

## The part that survives beyond this example

For odd p with ord_p(2)=2d, any complete set of representatives of c<2> modulo sign gives the same distribution of sums of independent signed half-terms. This is because the representatives can be reordered and sign-flipped into c·2^j for 0≤j<d. The resulting law is that of c times the consecutive integers 1 through 2^d reduced mod p. The choice and independence of *both* signed lamps at each step is the real hypothesis; a degree-four count per layer alone would not suffice.

If T denotes the **unnormalized** positive transition matrix, the restriction of T^17 to each layer is 18,027,145·J−I. In particular modulo 2 it is J+I, the projection onto even-sum vectors of that odd-sized layer. For the normalized walk this says the 17-step defect from uniform is precisely −4^−17 on every zero-sum layer vector. This is an exact block return, not a spectral claim about the random walk which allows both signs at each step.

The [Hasse-jet read](https://github.com/eliottcassidy2000/math/blob/829c6f9ac3bdb1e5934ebdec0b815aa4ffce4f8d/research/witt-rectification-one-center-hasse-jets-lucas-erosion.md) illustrates the complementary use of a digit register: here the entire digit cube is available after choosing an orientation, whereas truncated Hasse reads retain only the admitted digitwise submasks. The counting proof gives no new simultaneous original Witt or arithmetic gluing theorem.
