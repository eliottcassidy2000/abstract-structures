# Exact large-prime cost for radius two and three in the midpoint windows

This sharpens the [odd-diagonal full-window bound](https://github.com/eliottcassidy2000/math/blob/20fd31a7c9856315391a73d289feb4aa9106fa4c/research/gilbreath-entire-midpoint-windows-odd-diagonal-crt-cover.md) for both prime-admissible phases of the exact cap-18 Gilbreath lift. Write L for the number of marked primes in the flat run at offset 70 and n=L−1. Use L≥59 in phase 0 and L≥55 in phase 4, with the usual depth congruences. First keep the **even-A parity class** of the odd-diagonal construction. For radius R=2 or 3 around every true midpoint:

- If parity disposes of the even integers but every other probe must get a generic large auxiliary divisor, the exact cost is **n+1**.
- Allow the ordinary mod-3 wheel to sponsor probes as well, and the exact **large** divisor cost drops to **n**. This works on actual affine prime packets, not just residue classes.
- In fact, in any such packet with flat marks greater than L and with even A, the n flat true midpoints are pairwise coprime and each has all prime divisors greater than L. So the large-divisor lower bound in the second case is independent of how the packet was constructed.

The conclusion only covers the fixed midpoint neighborhoods. It is neither a consecutive-prime packet nor a counterexample to Gilbreath.

## Three rows and a controlled permutation

In (s,c) coordinates the probe form is x+sA+c and each mark has both coordinates even. Impose A even and x odd; odd c probes are then even, hence composite once large. For even c, use j=(s−1)/2, t=(c−70)/2. The active flat window is j∈I=[6,L+4] and t=−1,0,1 for either radius. A line
```
 j=j_0+b t,  b∈Z, b≠0
```
is a legal CRT line. Indeed s−bc=2j_0−70b+1 is odd, which no marked point can satisfy. A sufficiently large fresh prime not dividing b allows solving for A and x along this line and avoids all marked zeros there.

Sponsor all c=68 probes, flat or not. For the first model buy one extra generic large prime with A=0, x=−68 mod that prime; no marked offset equals 68. In the second model the already forced A=0 and x=1 mod 3 sponsor this row at no large-prime cost.

For each remaining end probe, fix the line with b=1 and j_0=j−t. The constant-size end check below gives 6≤j_0≤L+3 for all these probes, and at most 31 distinct forced j_0. Prescribe π(j_0)=j_0+1 on these starting slots. There are no repeated targets or fixed points. At least two slots remain on each side, and a partial bijection with no fixed points then extends to a full derangement: the remaining bipartite graph is complete except for a matching, and satisfies Hall's condition. For every j_0∈I use the line with b=π(j_0)−j_0. The n lines cover all at t=0 by their starting slots, all at t=1 by the permutation, and all required uncovered end probes by the fixed part. This is the desired upper bound.

```js
for(const [phase,L] of [[0,59],[4,55]]){
 const C=(phase?[0,4,4,18,34,34]:[0,0,4,18,34,34]).concat(
   Array(L).fill(70),phase?[102,130,150,174,174]:[102,130,150,174,190]);
 const left=new Set(),right=new Set();
 for(let j=0;j+1<C.length;j++)if(j<6||j>L+4){
  const m=(C[j]+C[j+1])/2;
  for(let c=m-3;c<=m+3;c++)if(c%2===0&&c!==68){
   const j0=j-(c-70)/2;
   if(j0<6||j0>L+3)throw Error("position");
   (j<6?left:right).add(j0);
  }
 }
 if(left.size+right.size>31)throw Error("remaining slots");
}
```
Increasing L shifts all right-end indices and the upper constraint by the same amount, and does not move left-end indices. Union size is at most the sum used in the check. Radius two is contained in radius three. The large-prime constraints and the ordinary prime wheel combine by CRT. The marked forms have different slopes and positive local factors, so the [finite-complexity prime-forms argument](https://github.com/eliottcassidy2000/abstract-structures/blob/8eee01553d0e961b4de7f833ba5da221520dd834/abstract-concepts/gilbreath-true-midpoint-probes-sharp-two-unit-repair.md) realizes them with all prescribed composites large.

## Both lower bounds

In the generic line model n central flat probes at c=70 require n different nonhorizontal lines, since the horizontal line contains marks. Suppose just n lines suffice without small-prime sponsorship. At each of t=−1,0,1 the multiset of their j values would have to be I. Write them j_i+b_i t (for a general line, these parameters may be rational), where b_i≠0 because a CRT line with coefficient of c equal to one cannot have constant j. The polynomial Σ_i (j_i+b_i t)² takes its same value at three different points, so its quadratic coefficient vanishes. This contradicts Σ_i b_i²>0. Hence n+1 is necessary even though c=68 and c=72 would individually allow horizontal lines.

For arbitrary ordinary prime sponsorship, first consider an actual packet with L prime marks larger than L in the flat AP and A even. Every odd prime p≤L must divide A, else the flat progression hits zero mod p and a marked prime is composite. If p divides A, it does not divide x+70, since then all flat marks would be divisible by p. Thus no p≤L divides a flat midpoint (also x+70 is odd). If a prime divides two flat true midpoints, it divides 2A times the difference of their j indices, of absolute size at most L−2. It cannot divide A or 2, so it would be a prime ≤L, impossible. This proves the intrinsic pairwise coprimality claim and forces n independent primes >L to sponsor the n flat composites. It also explains why the mod-3 saving is restricted to a side row rather than the flat probes themselves.

## Changing parity: a constant-size cover instead

The even-A restriction is essential. With A odd and x odd, every **even** c probe is instead an even integer, including every true flat midpoint. Every remaining offset c is odd, and hence its horizontal line is safe because all marked offsets are even. To cover its entire row, use one fresh prime q with A=0 and x=−c mod q, where q exceeds all differences from marked offsets. Keep the ordinary mod-3 condition; c≡2 mod 3 probes already receive a divisor there.

This gives a bound independent of L for either fixed radius. Counting the odd offsets not already killed mod 3 gives upper bounds **18 and 27** auxiliary primes at radii 2 and 3 in phase 0, and **17 and 28** in phase 4. These four bounds are not claimed optimal. The count uses the displayed packet words with three copies of 70 in place of the flat run, since extra copies introduce no new offset. The even-A lower bound cannot be applied after this change of parity.
