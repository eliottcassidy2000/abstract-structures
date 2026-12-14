# A two-unit odd first failure prescribes the entire reversed top parity word

Combine the [Mersenne off-wall ramps](https://github.com/eliottcassidy2000/math/blob/db4fde1c2e9b70865248d1fce1cfddd31c225a6b/research/gilbreath_mersenne_two_unit_all_wheel_ramps_20261214.md), the [two-unit wheel test](gilbreath-headroom-two-prime-wheel.md), and the [first-failure terminal collar](gilbreath-first-failure-terminal-collar.md).

Suppose a first wall failure of odd height h≥3 at depth d has source h+2. Write s for the last previous black depth. Its terminal support consists of s+1 half-gaps all congruent to 1 mod h+1. In particular they are all odd. Let r_j=b_(d−j) be the reversed top half-gap bits on 0≤j≤d. Then

    r_0=1;   r_j = 1 + [s is a binary submask of j−1]   (1≤j≤d),

with addition in F2. Thus this mechanism prescribes every top parity, not merely a period after matching the latest few gaps. The formula applies also to the Mersenne exception h+1=2^k for which off-wall wheel-admissible ramps exist.

Proof: the last-black strip in row s is (1,...,1,h+1). Read in reverse, its bit word is (0,1,...,1) because h is odd. Set u_j=1+r_j. The first s+1 entries of u are zero. For j≥s, the coefficient at j of (1+z)^s U(z) is the reversed row-s bit at j−s: this is the usual XOR read of the reversed top, since subtracting the constant word contributes zero across s≥1 differences. Hence that product agrees through degree d with z^(s+1)/(1+z). Invert the power of 1+z as a formal series to obtain U(z)=z^(s+1)/(1+z)^(s+1) through degree d. Its coefficient at j≥1 is binomial(j−1,s) modulo two, with zero when j−1<s. Lucas yields the stated submask formula.

This can be tested without knowing h or the geometric turn sequence: if P is the least power of two above s, each positive-index reversed residue class modulo P is now prescribed exactly. There are exactly 2^(log2(P)−popcount(s)) zero bits in each full positive-index P-block. The exceptional index 0 is marked, not wrapped around. For example, the anchored bits b_0,b_1,b_2=(1,1,0) imply that s is a submask of d−3 but of neither d−2 nor d−1 for d≥3. The exact parity template, plus the already required terminal mod-(h+1) progression, is a potential joint sieve that the unanchored ramp alone cannot test. No uniform prime exclusion is claimed.

## Unconditional exclusion of every odd two-unit first failure

For d≥24, the anchored bits b_1,b_2,b_3=(1,0,1) say that m=d−3 contains s while neither neighbor m−1,m+1 does. If m were even, m+1 would retain all its binary bits, impossible. Hence m is odd, and m−1 differs from m only by clearing its lowest bit, so s is odd. But then the submask template cannot have zero at two adjacent positive reversed indices: both corresponding consecutive values of j−1 would need to be odd. The consecutive primes 89,97,101 give two adjacent even half-gaps (4,2) at forward indices 22 and 23, contradiction since both are positive reversed indices for d≥24.

For d≤23, direct differencing through the first 25 odd primes verifies the wall is binary, independently of ancestry. The exact replay below confirms this and the short anchored parity words.

```js
const p=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101];
let a=p.slice(1).map((x,i)=>(x-p[i])/2);
if(a.slice(1,4).map(x=>x%2).join()!=="1,0,1"||a.slice(22,24).join()!=="4,2")throw Error("anchor");
while(a.length){
  if(a[0]>1)throw Error("nonbinary wall");
  a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));
}
```

This rules out the Mersenne exception **at the anchored first failure**, despite the unbounded all-wheel examples off the wall. It applies to every odd h when the seed is h+2. It does not cover odd first failures with three or more units of total toll or general even first failures.
