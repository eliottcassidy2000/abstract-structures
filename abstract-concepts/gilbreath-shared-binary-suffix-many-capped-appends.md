# One binary suffix certifies many ordered prime-2 appends

Use the [anchored right-edge append rule](https://github.com/eliottcassidy2000/math/blob/d5519c289d5fcb6976f58e8c3e368b0574e7ff94/research/erdos-gilbreath-anchored-right-edge-complete-interval-and-shortest-hole.md) and the [arbitrary sparse-pulse strip bound](https://github.com/eliottcassidy2000/abstract-structures/blob/2aaae66ef8a57528f0f3f0bd5570e21f69af5a27/abstract-concepts/gilbreath-arbitrary-sparse-binary-tail-pulse-budget.md). The two-append literature asks whether the first new edge has *its entire new positive band* safe. Here the future append inputs stay in a common prescribed cap, which allows one shared suffix to certify an arbitrary finite batch in order.

**Theorem.** Let (B=(b_0,\ldots,b_{n-1})\) be an old half-gap right edge, all values at most an integer (H\ge2). Suppose (b_D,\ldots,b_{n-1}\) are binary, with (W) ones. For (k\ge1) write (Q=2^{\lfloor\log_2 k\rfloor}). If
```
W > Q(H−2) + (k−1)(k+2)/2,
```
then **every** sequence of (k) appended half-gaps in `[0,H]` has all (k) successive apices binary, not just the last. If the original prime-2 wall has stayed at 1 before this batch, it remains at 1 through it. No assumptions on the ordering, recurrence, or spacing of the binary suffix's ones are needed.

## Proof: turn the right-edge batch sideways

Write (c_r(i)) for height at depth (i) on the edge after (r) appends, and (c_0(i)=b_i). Each new edge has initial height equal to the appended half-gap and satisfies
```
c_r(i+1) = |c_r(i) − c_(r−1)(i)|.
```
Thus (r=1,\ldots,k) form the width-(k) integer strip of the pulse lemma, with **depth** as time. At depth (D), all entries are still bounded by (H), since absolute differences of two capped nonnegative integers stay capped. The binary input is now exactly the old suffix. The displayed pulse inequality makes every new edge binary **at common depth (n)**. The first new edge ends there. The longer edges cover a triangular staircase past depth (n); at each step, an edge still present has its immediate predecessor present at the preceding depth. XOR closure makes this entire staircase binary, including every intermediate apex. That last step is essential: a final apex alone would not certify the earlier first crossings.

## Checkpoints from actual consecutive primes

Sieve consecutive primes through 300,000 and form each true old edge, starting at prime 3. The maximum actual half-gap in this scan is 43; fix the **future** cap at (H=64), which is deliberately larger. Here (D) is the first depth after the last nonbinary old edge cell (zero if none).

| Old endpoint prime | Number of old half-gaps | D | Binary suffix pulses W | Guaranteed number of future appends |
|---:|---:|---:|---:|---:|
| 1,009 | 167 | 7 | 77 | 1 |
| 10,007 | 1,228 | 10 | 628 | 15 |
| 50,021 | 5,132 | 19 | 2,595 | 34 |
| 100,003 | 9,591 | 9 | 4,821 | 63 |
| 200,003 | 17,983 | 6 | 9,026 | 100 |
| 299,903 | 25,987 | 8 | 12,819 | 127 |

Every old endpoint scanned from 100,003 through 300,000 certifies **at least 63** arbitrary capped appends. The first scanned endpoint certifying 64 is 126,173, with (D=4,W=6,063). These are lower bounds on the number of safe appends; they are not claims that the ((k+1))-st append can fail.

```js
const X=300000,A=new Uint8Array(X+1),P=[];
for(let p=2;p<=X;p++) if(!A[p]){
 if(p>2)P.push(p);
 for(let j=p*p;j<=X;j+=p)A[j]=1;
}
const B=new Uint16Array(P.length),H=64;
function price(k){return 2**Math.floor(Math.log2(k))*(H-2)+(k-1)*(k+2)/2;}
function guaranteed(W){
 let l=0,r=W+2;
 while(r-l>1){const k=(l+r)>>1;if(W>price(k))l=k;else r=k;}
 return l;
}
let min=Infinity,first64=null,maxGap=0;
for(let n=0;n<P.length-1;n++){
 let c=(P[n+1]-P[n])/2,D=0,W=0;maxGap=Math.max(maxGap,c);
 for(let j=0;j<=n;j++){
   const a=c;c=Math.abs(c-B[j]);B[j]=a;
   if(a>1){D=j+1;W=0;}else W+=a;
 }
 const p=P[n+1],k=guaranteed(W);
 if(k>=64&&first64===null)first64=[p,D,W];
 if(p>=100003)min=Math.min(min,k);
 if([1009,10007,50021,100003,200003,299903].includes(p))
   console.log(p,n+1,D,W,k);
}
console.log(maxGap,min,first64); // 43,63,[126173,4,6063]
```

This is one shared finite guard for many consecutive first-hit checks, not a proof of infinite renewal. Passing a batch does not by itself build a new suffix with enough pulses at its endpoint, and the actual prime gaps are not uniformly bounded by this fixed cap.
