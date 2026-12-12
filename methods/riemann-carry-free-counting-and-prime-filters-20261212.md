# Carry-free packing, and a tight formal prime-power filter

A reusable move shared by [Stockmeyer–Meyer's carry-free clause digits](https://people.csail.mit.edu/meyer/meyer-stockmeyer-word-probs.pdf), [Fortnow's proof of Toda, §§2–4](https://theoryofcomputing.org/articles/v005a007/), and the [quartic positional decoder](https://github.com/eliottcassidy2000/math/commit/169b4b90039f4c5967d125212745ac1e0837a818) is to recover discrete information in a digit before mixing the data. These uses differ in what resources they charge: quantifier blocks, counting-oracle calls, and exact trace bits.

Fix a prime p and a residue a. For each integer read v, b(v)=1−(v−a)^(p−1) is 1 modulo p when v≡a, and 0 otherwise. For an integer target depth t≥1, set
```
M_t(x)=Σ_(j=t)^(2t−1) binom(2t−1,j) x^j(1−x)^(2t−1−j).
```
This integer polynomial is divisible by x^t; by the binomial theorem 1−M_t(x) is divisible by (1−x)^t. Thus M_t(b(v)) is the exact residue-class indicator modulo p^t. If p^t exceeds the number of reads, summing these filtered values and taking the principal residue gives the exact count. There are no independent-randomness assumptions. It generalizes the parity lift while keeping the filter degree linear in the requested depth. At t=2 this is 3x²−2x³.

**Exact degree statement.** Among polynomials over Q required to have these *formal vanishing orders*, degree 2t−1 is minimal and M_t is unique at that degree. Both multiplicities force the derivative to be divisible by x^(t−1)(1−x)^(t−1); the derivative is nonzero because the values at 0 and 1 differ. Uniqueness follows by subtracting two candidates and noting that the difference is divisible by x^t(1−x)^t. This is not a lower bound on arbitrary polynomials that happen to agree on integers modulo a fixed prime power.

For a fixed prime and exponentially many polynomially indexed seeds, the filter has polynomial degree when t is linear in the seed length. Uniform integer addition, multiplication and summation over all seeds can be handled in GapP when the original reads are GapP. What remains essential in Toda is the separate randomized parity simulation; the filter alone provides neither a simulation of a new class nor a PH lower bound.

Minimal replay: for each p in {2,3,5}, t=1,…,7, and each integer v in [−20,20], evaluate the binomial polynomial exactly and check its residue against the indicator. The proof above covers all p,t and inputs.

Successful replay below checks 2,870 exact input/residue cases.

```js
const mod=(x,m)=>(x%m+m)%m;
function bin(n,j){let z=1n;for(let i=1;i<=j;i++)z=z*BigInt(n+1-i)/BigInt(i);return z;}
let passes=0;
for(const p of [2n,3n,5n])for(let t=1;t<=7;t++)for(let a=0n;a<p;a++){
 const n=2*t-1,m=p**BigInt(t);
 for(let v=-20n;v<=20n;v++){
  const x=mod(1n-(v-a)**(p-1n),m);let c=0n;
  for(let j=t;j<=n;j++)c+=bin(n,j)*x**BigInt(j)*(1n-x)**BigInt(n-j);
  if(mod(c,m)!==BigInt(mod(v-a,p)===0n))throw Error("filter");
  passes++;
 }
}
if(passes!==2870)throw Error("count");
```
