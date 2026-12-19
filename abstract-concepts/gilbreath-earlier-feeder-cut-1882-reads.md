# The same 4,000 Gilbreath appends need only 1,882 alternating reads

At the actual old prime 299,903, assume cap 64 on all append half-gaps. Against arbitrary substitutions respecting the read phase bits, the whole 4,000-append block ending at prime 350,179 is safe using only the even-index launch parities through **3,764**: 1,882 reads, 118 fewer than the prior 2,000-read result. The unread tail is 236 columns. A second cut reads 1,935 bits through column 3,870 and certifies 4,100 appends through prime 351,413. The final times of the two calendars are 25,910 and 25,858, respectively, both within the common apex time 25,978.

## Exact replay

Use the right-edge initialization and rectangular parity-narrowing recurrence in [Hardy's 4,000-column proof](https://github.com/eliottcassidy2000/math/blob/db169afdc7be1ff5d273d3f706ef6c4869ea673c/research/hardy-gilbreath-periodic-parity-erasures-half-reads-4000.md), with q=2, e=1. Stop propagation at the chosen even feeder r, not at 4,000. At each j≤r propagate to its own apex N+j−1; assert U≤1 there. At r use the stored ordinary-depth upper bound U and parity reference Z to build the [graded moving calendar](https://github.com/eliottcassidy2000/abstract-structures/blob/bd3fcfc8af907d8c3e0630ecdd684242b64dcdd2/abstract-concepts/gilbreath-graded-moving-feeder-half-reads-4224.md). This uses only the first r input bits at even launches, not any retained bits or magnitudes from the tail. Sieve to at least 352,973 to verify the recorded endpoints.

```js
function calendar(N,r,U,Z,w){
  const S=N-9,d=Array(65).fill(0),next=Array(S+2).fill(S+1);
  for(let s=0;s<=S;s++)
    for(let h=2;h<=U[r+8+s];h++) d[h]=s;
  for(let s=S;s>=0;s--){
    const t=r+8+s;
    next[s]=!(t&1)&&Z[t]?s:next[s+1];
  }
  let s=0;
  for(let h=64;h>=2;h--){
    const at=Math.max(s,d[h])+w;
    if(at>S||next[at]>S) return Infinity;
    s=next[at];
  }
  return s;
}
```

| Feeder r | Read count | Width | End column | Final time |
|---:|---:|---:|---:|---:|
| 3764 | 1882 | 236 | 4000 | 25910 |
| 3780 | 1890 | 236 | 4016 | 25958 |
| 3840 | 1920 | 232 | 4072 | 25906 |
| 3870 | 1935 | 230 | 4100 | 25858 |
| 3940 | 1970 | 228 | 4168 | 25964 |
| 4000 | 2000 | 224 | 4224 | 25916 |

This is a sufficient budget, not a minimum. Cutting the feeder earlier can lengthen the robust unread tail even while it shortens the total block. The right comparison fixes the endpoint, not the feeder.

## Why a direct erasure is different

For the old r=4000 certificate, the 63 selected tail pulse syndromes have rank 63 over F₂ as linear forms in the 2,000 marked launch bits. Indeed the coefficient of launch i on ordinary row t is the bit-submask test `((r-i)&t)===r-i`; Gaussian elimination of the 63 rows proves the rank. Fully 691 of the marked launches do not occur in those selected rows. They are not automatically removable from the *prefix* certificate: for instance omitting only launch 3,746 leaves every selected pulse unchanged, but the original rectangular interval proof already fails at the apex of column 3,746 itself. Simply adding lower-bound-positive pulse dates to the original calendar, or running only the interval proof without a tail calendar, does not explain the improvement: the former leaves width 224 unchanged; the latter certifies only one unread column at the old cut. The new statement remains a finite anchored certificate, not indefinite renewal.
