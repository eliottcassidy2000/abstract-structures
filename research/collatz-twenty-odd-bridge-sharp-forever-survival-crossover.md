# The twenty-odd bridge crossover at 54 is permanent

This concerns the *two conditioned bridge cylinders* in the [survival crossover note](https://github.com/eliottcassidy2000/math/blob/bfbbfa38365d58d424b0c05eb37b582f9998cea6/research/collatz-twenty-odd-pell-shared-drop-clock-and-survival-crossover.md), not the full unconditioned twenty-odd family. The three-halving cylinder has lower survival at steps 32–53 and strictly higher survival from step 54 onward. Moreover, 54 is the first time its survivor distribution dominates the two-halving survivor distribution in every upper tail of the total odd count (mass not conditioned on survival).

Use the common denominator at t=27. The signed distribution of odd-count mass, three-halving minus two-halving, has numerators 1,−2,1 at counts 20,21,22, and denominator 4. At each later t, add adjacent numerators and zero entries at which 3^K≤2^t. The denominator doubles. Exact arithmetic finds negative total difference at t=32,…,53, positive difference 279949/2^29 at t=54, and **every upper tail nonnegative** at 54. Prior to 54, either the total is negative, or it is zero with some negative upper tail. The replay verifies this sharper assertion too.

For persistence, add an absorbing dead state below every surviving count. Alternatively work directly with subprobability measures: applying the same free suffix of length N gives a nonnegative increasing survival function f(K) of K, since every prefix inequality is increasing in the initial K. Summation by parts pairs its nonnegative increments with the upper tails at 54. The all-odd suffix always survives, so f(K)≥2^(−N) on both initial supports. Subtracting this common bound gives the explicit positive lower bound 279949/2^(29+N) for the survival difference at t=54+N. This argument is the two-cylinder version of [the order-preserving coupling for the full 14-odd family](https://github.com/eliottcassidy2000/math/blob/fb40a3464565c94738af6c83352cc83775fb965f/research/collatz-fourteen-odd-pell-exact-drop-law-single-crossover.md). No claim is made about all Pell indices having finite first drop or about the unconditioned full twenty-odd mixture.

```js
let d=[1n,-2n,1n];
for(let t=27;t<=54;t++){
 if(t>27){
  const p=2n**BigInt(t);
  d=Array.from({length:d.length+1},(_,i)=>3n**BigInt(20+i)>p?(d[i]??0n)+(d[i-1]??0n):0n);
 }
 let s=0n,min=0n;
 for(let i=d.length-1;i>=0;i--){s+=d[i];if(s<min)min=s;}
 if(t<=31&&s!==0n||t>=32&&t<54&&s>=0n||t<54&&min===0n||t===54&&(s!==279949n||min<0n))throw Error(String([t,s,min]));
}
```
