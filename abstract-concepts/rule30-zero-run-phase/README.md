# Rule 30 zero-run memory needs a four-phase read at five flips

**Exact finite result at every run length.** The [two-flip parity obstruction](https://github.com/eliottcassidy2000/math/commit/dc0e2b01904771095b857b2247d4b089df07f6f2) does not exhaust the memory. After observing a zero run of length n in the fair speed-one characteristic, the probability of seeing **11100** next is, for all n >= 3:

| n mod 4 | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| numerator out of 1024 | 60 | 71 | 36 | 89 |

Four distinct masses make run parity insufficient. For this conditioned family, five flips is the shortest contiguous future window detecting the four-phase effect: the **entire** four-flip distribution has eventual period two starting at n=4, and shorter window laws are marginals of that distribution. The four-phase statistic does not concern the single-seed center or assert any bound on prime conditional hits in Gilbreath.

## Calculation and why it covers all n

Use the earlier trimming lemma: the event fixes the first 2n coordinates to zero, leaving a fair suffix which advances by G^n, with G(z)=U(00z). A window of k flips uses exactly the first 2k coordinates as an upper bound on dependency. Encode the first coordinate in the least significant bit. On 2k coordinates, G = ((x << 2) XOR ((x << 1) OR x)) masked to 2k bits. The four-vertex XOR chart stores the two operands as disjoint duad marks; the OR branch must be formed before taking XOR, and the two marks are not discarded mid-composition. For the five-flip statistic the finite identity G^15=G^11 on ten bits makes the terminal distribution four-periodic forever. For the four-flip distribution use G^10=G^8 on eight bits and check the preceding steps back to n=4. This is the same input/output distinction as the [marked closure certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/marked-prime-prefix-binary-closure-certificate.md): a coarse observed law can already look periodic before the complete state does. In particular, a geometric zero-run law cannot certify the conditional central hits required in the bounded Gilbreath reset argument.

```js
const check=(k,t,p)=>{
  const N=1<<(2*k), G=x=>((x<<2)^((x<<1)|x))&(N-1);
  const arr=Array.from({length:N},(_,i)=>i), hist=[];
  for(let n=0;n<=t+p;n++){
    const h=new Array(1<<k).fill(0);
    for(const y of arr){
      let x=y,w=0;
      for(let i=0;i<k;i++){
        w=2*w+Number((x&3)!==0);
        x^=(x>>>1)|(x>>>2);
      }
      h[w]++;
    }
    hist.push(h);
    if(n===t) var fixed=arr.slice();
    if(n===t+p && !arr.every((x,i)=>x===fixed[i])) throw Error("return");
    for(let i=0;i<N;i++) arr[i]=G(arr[i]);
  }
  return hist;
};
const a=check(5,11,4), b=check(4,8,2);
if(a.slice(3).some((h,i)=>h[28]!==[60,71,36,89][(i+3)%4])) throw Error("five");
if(b.slice(6).some((h,i)=>h.some((x,j)=>x!==b[i+4][j]))) throw Error("four");
if(b[4].every((x,j)=>x===b[5][j])) throw Error("period one");
```

**Fork-free support law.** After n≥16(2k−1) zero observations, the next k≤26,604 fair-input characteristic flips have less than six bits of conditional entropy. For k≥210 the support contains exactly 32k−3376 words. First-nonzero position plus the phase of the classical left-diagonal orbit suffice for the forecast; the weights can retain the phase even though the support does not. [Proof and replay](https://github.com/eliottcassidy2000/math/commit/e4dd79fd0c0ab33212a357305e0906c6648b541f). The [cap-two fold counterpart](https://github.com/eliottcassidy2000/math/commit/b41e23e5f524e286ca9b9f4b5fcbec93c56c6ec8) has unbounded dyadic phases despite an iid fair parity trace, and no finite hidden-state model except at its exact two-state law.

**Backwards boundary.** Read a zero block by the right-to-left inverse of U^L and the pre-run words have an odd clock: 1101 has a three-phase weight, and ten preceding flips first see six phases. The two-bit inverse semigroup explains why the only odd period factor is three and why internal reverse periods are unbounded. This does not yet prove unbounded periods in the weighted flip projections. [Proof and replay](https://github.com/eliottcassidy2000/math/commit/c16b7ff90297530f44976228832b177e909701fa).
