# Exact one-active-gate path count in a Gilbreath cone

Let the initial binary gate word have length T, and set Δb(i)=b(i)+b(i+1) over F₂. Start at the single apex in row Δ^(T−1)b and walk backward to row b, taking either parent at each step. Include both endpoints when counting active (one-valued) gates.

**Theorem.** Exactly one active gate can be achieved on a path if and only if the original word, other than the zero word, is a restriction of a translated Pascal sequence
```
b_i = binom(i−a,t) mod 2,   0 ≤ i < T,
0 ≤ t < T,                 0 ≤ a ≤ T−t.
```
Negative upper indices use the integer-valued binomial convention. The zero word is the only word having a path of cost zero. Therefore the number of admissible words of minimum cost at most one is
```
1 + sum_{t=0}^{T−1} min(T−t+1, 2^ceil(log2(t+1))).
```
This is Θ(T²). The same count divided by 2^T gives an upper bound for a peak above 1 after T double steps when initial integer heights are at most 3 and gate bits are independent fair bits. This improves the polynomial factor in the [general fixed-height estimate](https://github.com/eliottcassidy2000/math/blob/6c9d2f3ab3a9c89ecaed11bf18bbe8beba3925d6/research/gilbreath-binary-gates-sharp-pointwise-exponential-cooling-rate.md) in that case, but is not an exact survival probability.

## Classification

One gate at depth t is active. The zero path from the apex down to row t+1 forces the *whole* row Δ^(t+1)b to vanish: successive zero tests with nested intervals determine all entries of that row, adding one endpoint of coefficient one each time. This assertion is vacuous when t=T−1. Hence Δ^t b is constant and is 1. The zero path below row t likewise forces a consecutive length-t interval of zeros in b. If its start is a, then 0 ≤ a ≤ T−t. The recurrence Δ^t b=1 has coefficient one at both extremes, so these t consecutive bits determine the word in both directions; the displayed Newton binomial has the required values. For t=0 simply take the all-ones word. Conversely, for any allowed a take the zero subcone over the length-t interval, the active parent-window immediately extending it on an available side, and then go up to the apex through the identically zero rows beyond t.

The sequence has least period P=2^ceil(log2(t+1)): Δ^P=I+shift^P and Δ^t b=1, so P is a period, and if P>1 its half cannot be a period. The least period divides P. Two shifts agree on the length-T word only if they agree everywhere, since their difference satisfies Δ^t=0 and T≥t+1 (t=0 is constant). Conversely shifts congruent modulo P agree. Different t have different highest nonzero difference. The sum is quadratic from the t in [T/4,T/2] alone, and the trivial T+1 bound on each term supplies the upper order.

## The integer obstruction after the path test

The exact gated update goes from a,b to |a−b|, except that a gate 1 subtracts two when the smaller endpoint is zero and the other is at least two. Trace a hot output back through larger parents. A gate 1 on that path forces a strict drop, even if the subtraction is not triggered: if the smaller endpoint is positive the absolute difference already drops. Starting at height at most 3 leaves at most one such visit.

The converse fails on the gate word 101 at T=3. Its later gate rows are 11 and 0; it has a one-active path. After the first update the two exterior heights are at most 2, since a 1-gate cannot output 3. After the second update both heights are again at most 2. To finish with 2 at the ungated apex these must be (2,0) or (0,2). At a 1-gate, height 2 demands endpoints {3,1}, whereas 0 demands equal endpoints. So the intermediate row of three heights must be (a,b,b) or (b,b,a) with {a,b}={1,3}. Both a and b occur on its exterior, a contradiction. This is a concrete loss from integer comparison information, not from path counting or any assumption about actual primes.

## Independent replay

Checked every length-T word through T=17 by dynamic programming over all paths, computing the per-t counts by the last nonzero row. The height-three obstruction was also checked on all 4⁴ input height rows.
```js
for(let T=1;T<=17;T++){
 let count=Array(T).fill(0);
 for(let x=1;x<2**T;x++){
   let v=x,t=0,dp=Array.from({length:T},(_,i)=>(x>>i)&1);
   for(let n=T-1;n>0;n--){
     v=(v^(v>>1))&((1<<n)-1);
     if(v)t=T-n;
     for(let i=0;i<n;i++)dp[i]=((v>>i)&1)+Math.min(dp[i],dp[i+1]);
   }
   if(dp[0]===1)count[t]++;
 }
 if(count.some((x,t)=>x!==Math.min(T-t+1,2**Math.ceil(Math.log2(t+1)))))
   throw Error("count at "+T);
}
```

## Archive cues reexamined

- [Unlabeled uniform hypergraphs](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py): count distinct translates after identifying their stabilizer, not by counting path descriptions.
- [Square versus hexagonal Pell ladders](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/pell-hexagonal-farey-two-thirds-exclusion.md): a convenient periodic register is useful for exclusion without asserting that another constraint lifts. Here the Pascal clock counts necessary gate windows, not the odd-height lifts.
- [One-short progression repairs](https://github.com/eliottcassidy2000/math/blob/bd32fb3bffaed3c719a2414c1e76ba34f3deed2f/research/tournament-31-one-short-progression-repair-census.md): one unit of slack can conceal several incompatible local moves. In the gate triangle the obstruction already occurs with one marked visit and three levels.

This is a synthetic lane theorem. Neither the presence of a suitable binary lane on the prime-2 wall nor its finite-window gate distribution follows.
