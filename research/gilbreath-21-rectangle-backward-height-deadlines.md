# Backward height deadlines for the 21 actual-prime rectangles

The [21 touching 15-phase-fault receipts](https://github.com/eliottcassidy2000/abstract-structures/blob/0e419047335d335df8b4fd62564afe742234dea8/research/gilbreath-packed-15-phase-fault-prime-chain-through-2999999.md) admit a small **integer certificate for the fixed next rectangle**. Keep the complete ordered phase tape, both exact caps, and the last depth with old height above one. This suffices for 19 of the 21 rectangles. For the remaining two there is exactly one additional height-threshold test each. This summary does not predict the next raw gap, compute the next exact edge, or permit indefinite reentry.

## Reversal of the greedy test

Write (A_j) for the old integer half-gap edge in increasing depth, and let `last[h]` be the last j with (A_j\ge h), or −1. Fix the candidate receipt length D, the stage cap H from the two boundaries (at least two in this bank), and its set of robust parity blocks. All depths are zero-based and block ends are inclusive. The existing forward test, run from H down to 2, must select at height h a block starting at or after `D + max(previous_endpoint,last[h])`. The first previous endpoint is −1.

Compute the deadlines in the opposite order. Begin with (r=L-1), the largest allowed endpoint. For h from 2 up to H, choose the largest start s of any eligible block ending by r, and set `b[h]=s−D` and `r=b[h]`. An absent block or a deadline below −1 makes the test infeasible. If the backward schedule exists, the forward schedule succeeds **if and only if** `last[h]≤b[h]` at every height. Indeed, the latest admissible start maximizes the allowance both for the integer mark and for the preceding endpoint. Induct backward from the terminal bound for necessity. For sufficiency, the selected blocks themselves form a legal schedule in reverse order. In particular, the exact old-edge part of this fixed test is the conjunction of suffix-cap tests: all entries strictly after b[h] must be below h.

Let M be the exact old-edge cap and J the last depth with (A_j>1). Heights above M are vacuous. For each remaining height, J≤b[h] suffices without knowing the value at any individual depth. These comparisons hold at every height in 19 receipts. The exceptions are:

| Anchor | J | Extra test | Actual last occurrence at or above threshold |
|---|---:|---|---:|
| 525397 | 13 | No height ≥8 after depth 7 | 7 |
| 679891 | 10 | No height ≥4 after depth 0 | 0 |

Both tests pass exactly. Both marks really are missing from this summary on abstract integer edges: at 525397 change depth 8 from 0 to 8, and at 679891 change depth 1 from 2 to 4. Each change preserves the entire phase tape, M, J and the unsigned height at depth zero, but fails the corresponding fixed-schedule test. Keep the other boundary and phase block bank fixed. These altered edges are **not claimed to come from consecutive primes**, nor does rejection by the rectangle test imply a bad Gilbreath apex. The new calculation verifies the old-edge side of the archived bank. The exact opposite caps and 15-fault metric are inherited with their original scope; the backward algorithm does not make the height marks fault-tolerant.

## Replay

The sieve and integer recurrence recheck the old cap and all needed marks at every anchor. There is no truncated-height approximation: up to depth 128 compute exactly, and check that each boundary carry at depth 128 is binary. Inductively the old edge after that index is already binary, so the new edge stays binary there. Separately compute phases from the exact half-gaps, build the archived pulse distances, and run the deadlines. This certifies all 21 old-side receipt interfaces and verifies the two single-cell alias edits.

```js
const rows=[[299993,353917,4289,25995,5,7],[353917,408713,4225,30284,8,5],[408713,463781,4225,34509,5,9],[463781,525397,4737,38734,9,7],[525397,606811,6137,43471,8,6],[606811,679891,5441,49608,10,9],[679891,928427,18304,55049,4,3],[928427,1005679,5569,73353,14,11],[1005679,1073383,4865,78922,7,17],[1073383,1169029,6913,83787,13,5],[1169029,1258871,6401,90700,1,15],[1258871,1382039,8737,97101,12,5],[1382039,1488239,7489,105838,15,9],[1488239,1545007,3969,113327,8,29],[1545007,1965289,29249,117296,4,5],[1965289,2075867,7617,146545,20,17],[2075867,2247941,11777,154162,14,11],[2247941,2735581,33089,165939,6,6],[2735581,2847083,7553,199028,27,8],[2847083,2993083,9761,206581,4,22],[2993083,2999999,472,216342,13,11]];
const expected=[3,13,1,13,13,7,10,37,4,7,-1,7,15,19,3,77,35,16,11,14,3];
const K=128, sieve=new Uint8Array(3000001),p=[];
for(let i=2;i<sieve.length;i++) if(!sieve[i]) {
  if(i&1)p.push(i);
  for(let j=i*i;j<sieve.length;j+=i)sieve[j]=1;
}
function X(a) {
  for(let b=1;b<a.length;b*=2)
    for(let j=0;j<a.length;j+=2*b)
      for(let k=0;k<b;k++)a[j+b+k]^=a[j+k];
  return a;
}
function deadlines(endAt, D, H) {
  const b = [];
  let r = endAt.length - 1;
  for (let h=2; h<=H; ++h) {
    let s=r;
    while (s>=0 && endAt[s]>r) --s;
    if (s<0) return null;
    b[h]=r=s-D;
    if (r < -1) return null;
  }
  return b;
}
function phases(L) {
  const a=new Uint8Array(1<<Math.ceil(Math.log2(L)));
  for(let j=0;j<L;j++)a[j]=((p[L-j]-p[L-j-1])/2)&1;
  X(a);
  const E=new Int32Array(L).fill(L);
  for(let b=1;b<=L;b*=2){
    if(b/2+1<=15)continue;
    let all=true;
    for(let i=0;i+b<=L;i+=b){
      const row=X(a.slice(i,i+b));
      let c=0,z=0;
      for(let j=0;j<b;j++){c^=row[j];if(j+1<b)z+=c;}
      const dist=Math.min(z+c,b-z+(!c?1:0)-(!c&&(i/b&1)?1:0));
      if(dist>15)E[i]=Math.min(E[i],i+b-1);else all=false;
    }
    if(all)break; // Larger aligned blocks cannot improve an ending point.
  }
  return E;
}
let A=new Uint16Array(K+1),B=new Uint16Array(K+1),r=0;
const special=[];
for(let n=1;n<=rows.at(-1)[3];n++){
  B[0]=(p[n]-p[n-1])/2;
  for(let j=0;j<Math.min(n-1,K);j++)B[j+1]=Math.abs(B[j]-A[j]);
  if(n>K&&B[K]>1)throw Error("binary-tail induction");
  [A,B]=[B,A];
  if(n!==rows[r][3])continue;
  const [anchor,end,D,L,M,C]=rows[r];
  if(p[n]!==anchor||p[n+D]!==end)throw Error("endpoints");
  const b=deadlines(phases(L),D,Math.max(2,M,C));
  let J=-1,cap=1;
  for(let j=0;j<=K;j++)if(A[j]>1){J=j;cap=Math.max(cap,A[j]);}
  if(!b||J!==expected[r]||cap!==M)throw Error("old cap");
  for(let h=2;h<=M;h++){
    let last=K;while(last>=0&&A[last]<h)last--;
    if(last>b[h])throw Error("deadline");
    if(J>b[h]){
      const j=anchor===525397?8:1;
      if(!(j>b[h]&&j<J&&(A[j]&1)===(M&1)&&A[j]<h))
        throw Error("same-phase alias");
      special.push([anchor,h,b[h],last,j,A[j],M]);
    }
  }
  r++;
}
const wanted=[[525397,8,7,7,8,0,8],[679891,4,0,0,1,2,4]];
if(r!==21||JSON.stringify(special)!==JSON.stringify(wanted))
  throw Error("expected 21 joins and exactly two exceptions");
console.log(JSON.stringify(special));
```

## Cross-topic search and novelty

The [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/cross-fold-seams) and [one-height card](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/shared-height) suggested testing which unsigned information actually crosses the interface, not treating phase agreement as equality of integers. Three additional archive draws:

- [March Cayley coordinate change](https://github.com/eliottcassidy2000/math/commit/2f699e6aa4edad06df3a8ecc2302dc5b737a7dc6): a coordinate change over the rationals does not preserve information at the bad prime 2. Here exact dynamic reversal is in the *block schedule*, not an inversion of the absolute-difference rule modulo 2.
- [September Collatz dip-spectrum atlas](https://github.com/eliottcassidy2000/math/commit/b1bcb1b8c300b51bbbc46c8acffe12c0c344617d): distinguish a stopping-time guarantee from knowing the orbit. Likewise this rectangle acceptance certificate is not a general predictor for the outgoing edge.
- [December quartic edit envelopes](https://github.com/eliottcassidy2000/math/commit/5bb534e6cb16c0c35401414a1089bf18765aee76): preserve a simultaneous feasibility constraint rather than combining separate extreme witnesses. Here backward deadlines ensure that all height tests use one compatible schedule.

Compare the separate [actual-prime next-apex collision](https://github.com/eliottcassidy2000/abstract-structures/blob/422d42aef51055ae295514b56192f0d1ac4d4d6f/abstract-concepts/gilbreath-two-collar-actual-prime-exit-alias.md) and [two-append identifiability for binary edges](https://github.com/eliottcassidy2000/math/blob/95548a747f71ceb0be144eb41ef857515ed0ac46/research/heraclitus-gilbreath-binary-exit-state-two-append-identifiability.md). They address exact prediction under different readouts. Neither conflicts with compressing the verification of a specified finite receipt. The unresolved arithmetic is recurrence of suitable actual-prime receipts without a fixed horizon.

## Comparison with the parallel two-register audit

[Hardy's independent forward audit](https://github.com/eliottcassidy2000/math/blob/5a1dd82248641590d03cfe46eac4f2a4b3884c95/research/hardy-gilbreath-two-register-handoff-21-prime-receipts.md) keeps M and the exact last depth attaining M, and reproduces the schedule for any request of at least 47 at these anchors. It is the better interface for variable requests on this bank. The backward result is a checking interface for a specified request: it proves exactly which height inequalities are needed even without the shallow-hot-depth guarantee, and can avoid transmitting the exact last-maximum address when a verified coarse bound already implies its inequality. For this bank Hardy's uniform nonbinary-depth bound 77 (also reproduced by the replay above) can replace the per-anchor J wherever it fits. It fits every nonvacuous deadline except the same two listed in the table. So conditioned on that common bound and the archived opposite caps, the fixed list needs only the exact old caps and two extra yes/no height checks in total, in addition to the existing phase information. The conditions needed to regenerate those caps on future prime intervals remain unknown.
