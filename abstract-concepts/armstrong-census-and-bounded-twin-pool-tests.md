# Armstrong census: exact replay and two bounded twin-pool targets

## Census audit

The entries are counts of positive digit-power fixed points by base, not the fixed points themselves. The [archived radix/carry dictionary](https://github.com/eliottcassidy2000/math/blob/553dd1014cab558bf86b8a072a21570b11cf13b1/05-knowledge/results/radix_carry_moments_and_tournament_orbit_dictionary_20261205/README.md) gives an exact method: retain the digit histogram, compute the unique candidate, and replay its digit expansion. The histogram lets you propose; the positional replay lets you certify.

The table starts from [Dik Winter’s census](https://deimel.org/rec_math/dik2.htm). I individually replayed all 202 distinct base-15 words in the archived table with integer arithmetic. The convention is uniform: **202 positive, 203 including zero**. Base 10 likewise has 88 positive and 89 including zero. The base-four word 203 means 35, so it really is a three-digit fixed point, independently of the convention in base 15.

| Base | Positive total | Prime factors | More than one digit | Change from preceding base |
|---:|---:|---|---:|---:|
| 2 | 1 | 1 | 0 | — |
| 3 | 5 | 5 | 3 | 4 |
| 4 | 11 | 11 | 8 | 6 |
| 5 | 17 | 17 | 13 | 6 |
| 6 | 30 | 2·3·5 | 25 | 13 |
| 7 | 59 | 59 | 53 | 29 |
| 8 | 62 | 2·31 | 55 | 3 |
| 9 | 58 | 2·29 | 50 | -4 |
| 10 | 88 | 2·2·2·11 | 79 | 30 |
| 11 | 134 | 2·67 | 124 | 46 |
| 12 | 87 | 3·29 | 76 | -47 |
| 13 | 201 | 3·67 | 189 | 114 |
| 14 | 103 | 103 | 90 | -98 |
| 15 | 202 | 2·101 | 188 | 99 |
| 16 | 293 | 293 | 278 | 91 |

Base 15 contributes 14, 2 and 186 across lengths 1, 2 and ≥3. Its **153 odd-length and 49 even-length** fixed points are another exact census split: 153 is the familiar decimal cube fixed point, and 49 is the Paley tower size in a different archive thread. Those numerical matches are not counting explanations. There is a genuine local explanation for ten base-15 consecutive pairs obtained by the same final-digit swap: among multidigit words, every valid final 0 swaps to a valid final 1 and conversely, since the positional value and the power sum both change by one. This accounts for twenty catalog entries. Independently, the two-point sector comes from the two-square circle: (2a−b)²+(2c−1)²=b²+1 for the digits (a,c). In base 16 the radius squared is the Fermat prime 257, so the only Gaussian possibilities are the boundary ones, not legal two-digit words. These explain subsets of the counts, not the full fluctuations. In the displayed range the three downsteps are 62→58, 134→87 and 201→103, and even after subtracting the forced one-digit population the same three downsteps remain.

## What transfers: a bounded aggregate with an exact reverse map

For normalized twin-start block counts x_i≥0 put z_i=(x_(i+1)+x_(i+2))/2, t_i=√(x_i z_i), and m=E x_i on a finite cycle. The [one-sided pool inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/707e227c992d549b4c0053e816a850a0f05b747c/abstract-concepts/hardy-littlewood-one-sided-pool-and-linear-inverse.md) can be used with *one bounded, clipped average* and no selected set of good blocks. Define D=E(1−t_i)_+ = 1−E min(1,t_i). Then
```
D ≤ 2 E|x_i−1|,
E|x_i−1| ≤ 6(m−1)+12D.
```
For the first inequality use t≥min(x,z) and convexity of (1−z)_+. For the converse let y=x+z−2. AM–GM gives y⁻≤2(1−t)_+ and E y=2(m−1). Apply the ℓ¹ inverse of I+S/2+S²/2 of norm ≤3. In particular, with the calibrated upper mean m≤1+ε, deficit in a bounded pool score gives linear count error ≤6ε+12D. Unlike an uncapped moment, arbitrarily large individual pools cannot manufacture a passing score.

### A rational statistic and a Poisson-void reading

If a smooth rational function is easier to attack than the clipping threshold, use the bounded score R(v)=v/(1+2v) with v=x_i z_i. Its exact identity is
```
1/3 + (4/9)(t−1) − R(t²)
   = (t−1)²(4t+1)/(9(1+2t²)),  t≥0.
```
The right side G(t) is nonnegative everywhere and at least (1−t)²/27 on 0≤t≤1. Also E t≤m. If E R(v)≥1/3−δ and m≤1+ε, then E G≤δ+4ε/9; hence D≤√(27δ+12ε). The clipped statistic is sharper, but the rational statistic only asks for a lower bound on a single bounded expectation, with no moving tolerance or exceptional-set count. Conversely if E|x−1|→0, then x and z tend to one in probability and boundedness of R gives E R(v)→1/3.

Precisely, 1−2R(v)=1/(1+2v). If an independent exponential variable U has mean 1, and every actual cross-block twin pairing (there are x_i(x_(i+1)+x_(i+2)) times the squared block normalization) is assigned independent Poisson multiplicity of mean U divided by that squared normalization, the conditional probability of **no mark** is 1/(1+2v). Thus the lower score is also an upper bound of 1/3+o(1) on a void probability in a concrete randomized marked-pair test. No primality information is added by the randomization. The analytic target is the actual void bound plus the calibrated upper mean; neither follows from the digit count or from a fixed-moment sieve upper bound. This is the same separation as in the radix problem: the bounded report proposes a count, and a reverse identity with explicit loss certifies what the report determines.
