# A one-bit Gilbreath collar can cross a failed interval test

**Exact transfer and finite replay.** This extends the [bounded-entrance collar](https://github.com/eliottcassidy2000/math/blob/42ae25e2e5677d06d175d7a3a02e8278ae860e5a/research/gilbreath-terminal-bounded-entrance-shortest-collar.md), in the direction suggested by [amplified holes](https://github.com/eliottcassidy2000/math/blob/7447ba507d992b0a1f4d693ecc21b783a8ebb1f0/research/gilbreath-terminal-reset-sharp-hole-amplification.md) and the [prime subsequence obstruction](https://github.com/eliottcassidy2000/math/blob/fa1106cea460a838b213f45fb3d0181039fd4038/research/gilbreath-reset-induction-ordered-prime-subsequence-barrier.md).

Divide off-wall even states and drivers by two. The ordinary folds are x ↦ |x−a| and the terminal wall is |2x−1|. Consequently the last safe states are 0 and 1. Parity propagates independently of all comparison signs: r_out = r_in + a mod 2. At the last fold initialize U=q, where q is the known parity of its entrance. The safe set there in that parity is precisely [q,U] in steps of two.

Pulling a safe parity interval [q,U] back through a driver a gives exactly the inputs x ≥ 0 with x≡r=q+a (mod 2) and a−U ≤ x ≤ a+U. This is the full nonnegative initial interval of that parity through a+U iff a−U≤r. Thus the backward update is

    r = (q+a) mod 2;
    accept the fold iff a ≤ U+r;
    (q,U) := (r,U+a).

The extra unit in the inequality is real, not a rounding convention. At any accepted cut, if a prefix verifies x≤M, stop iff U≥M−((M−q) mod 2). Along a successful scan, the shortest accepted suffix is optimal for the given cap and parity alone: at every earlier stop U+2 is an allowed entrance whenever the stop test fails, and its path subtracts every remaining driver without reflection, ending at x=q_final+2. The final raw height is correspondingly 3 or 5. A blocked scan is only failure of this initial-interval method, not proof of a physical failure or failure of every longer suffix.

For a fixed cap the marked test is never worse than the all-parity collar when the latter succeeds. On every shared step, the marked U is the unmarked U rounded down to the output parity. If the unmarked accepts but the marked U is one less and a equals the unmarked U, then r=1, exactly the boundary exception. Same rounding transfers the stop test.

### The parity bit has a sparse Pascal read

Let h_1,…,h_D be the half-gaps between odd primes in the old prefix, and g the new half-gap. The D even right-edge drivers after division by two are a_i (i=1,…,D). Reflection disappears mod 2, so a_(i+1) = Σ_(j=0)^i binom(i,j) h_(D−j) mod 2. Summing by the hockey-stick identity gives the final parity g + Σ_(j=0)^(D−1) binom(D,j+1)h_(D−j) mod 2. Read only the nonzero submasks of D (expand (1+z)^D in F₂). In particular at dyadic D only h_1 and g are needed. This computes the one bit, not the heights of the terminal drivers.

### An arbitrarily long exact separation

Use supplied half-drivers 2^k,2^(k−1),…,2 before the final unit, k≥1. The unmarked rule already blocks at 2>1. On the odd sheet every step accepts at a=U+1, and the entire odd interval through 2^(k+1)−1 resets. In that same cap the even sheet resets exactly at x≡2 mod 4: all but the last half-driver are multiples of 4, so for an even input its class mod 4 is invariant until the fold by 2. After the larger-driver folds any input under that cap is ≤3, by repeated folding of [0,2a−1] into [0,a]. This checks both the safe and the bad even classes. It is a supplied-driver family, not a genuine prime realization.

### Consecutive-prime replay

Through prime 249,989, the fixed cap max(new gap, old even-edge maximum), in half-units, gives 22,042 successes for both collars. Counting the final unit among inspected drivers, the marked method is strictly shorter at 11,008 appends and never longer. Both longest collars occur at 186,569: 93 unmarked vs 90 marked. One small example is 29 with lengths 7 vs 2. These are results for the stated cap and finite range, not an all-depth bound or proof of Gilbreath.

```js
const N=250000,C=new Uint8Array(N),P=[];
for(let i=2;i<N;i++)if(!C[i]){
 P.push(i);for(let j=i*i;j<N;j+=i)C[j]=1;
}
const R=new Int32Array(P.length);R[0]=2;
let edge=0,b=0,better=0;
const best=[0,0],at=[0,0];
for(let d=1;d<P.length;d++){
 if(d>=2){
  const g=(P[d]-P[d-1])/2,M=Math.max(g,edge),L=[];
  if(R[d-1]!==1)throw Error("old wall");
  for(let k=0;k<2;k++){
   let q=k?((g&1)^b):0,U=k?q:1,n=1;
   while(U<M-(k?((M-q)&1):0)&&n<d-1){
    const a=R[d-1-n]/2,r=k?(q^(a&1)):0;
    if(a>U+r)break;
    U+=a;q=r;n++;
   }
   if(U<M-(k?((M-q)&1):0))throw Error("blocked");
   L.push(n);
   if(n>best[k]){best[k]=n;at[k]=P[d]}
  }
  if(L[1]>L[0])throw Error("regression");
  if(L[1]<L[0])better++;
 }
 let t=P[d];edge=0;b=0;
 for(let i=0;i<=d;i++){
  const c=R[i];R[i]=t;
  if(i>0&&i<d){edge=Math.max(edge,t/2);b^=(t/2)&1}
  t=Math.abs(t-c);
 }
}
if(P.length!==22044||P.at(-1)!==249989||better!==11008||
 best.join()!=="93,90"||at.join()!=="186569,186569")throw Error("census");
```

### Three archive transfers

- [Marked regular-gon tournament parity](https://github.com/eliottcassidy2000/math/blob/8e1bbd23e72df11defb53d13f0581d8ebe3973bf/05-knowledge/hypotheses/HYP-2090-lrc-simplex-polygon-parity.md): retain the observer / parity sheet when stating an interval guarantee; pooled symmetries can count sites not eligible for the marked object.
- [Tetrahedral S₃ character ledger](https://github.com/eliottcassidy2000/math/blob/8e1bbd23e72df11defb53d13f0581d8ebe3973bf/05-knowledge/results/session34_gauge_representations_20261023/gauge/tetrahedron_characters.py): transport the sign character as a one-bit group image while retaining the actual data for any height or identity test.
- [Six golden aliquot clocks](https://github.com/eliottcassidy2000/math/blob/8e1bbd23e72df11defb53d13f0581d8ebe3973bf/05-knowledge/results/aliquot_reflection_six_golden_rails_20261206/README.md): a smaller quotient can identify opposite marked sheets. Here retaining the bit changes which local inequality is justified. There is no claimed dynamical equivalence.

**Open:** prove that a genuine prime prefix always allows a suitable marked cut, or handle genuine failures of that sufficient test. Showing only that the entering height has the right parity does not establish the cap inequality.
