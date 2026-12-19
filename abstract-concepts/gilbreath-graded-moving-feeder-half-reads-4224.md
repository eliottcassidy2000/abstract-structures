# A graded moving boundary certifies 4,224 appends from 2,000 entrance bits

At prime 299,903, [Hardy's alternating phase reads](https://github.com/eliottcassidy2000/math/blob/db169afdc7be1ff5d273d3f706ef6c4869ea673c/research/hardy-gilbreath-periodic-parity-erasures-half-reads-4000.md) certify the first 4,000 capped appends from their 2,000 even-index launch parities. Keep **exactly the same reads** and cap 64. The proven range grows to **4,224**, ending at the actual prime 352,973. Actual half-heights in that range are at most 43, but the certificate makes no use of the 43 cap or of any launch parity after index 4,000.

## Transfer

Use the [apex-aligned moving clock](https://github.com/eliottcassidy2000/abstract-structures/blob/8326910fcb9b4903e7558747d270e50b33faea98/abstract-concepts/gilbreath-apex-aligned-moving-clock-411-appends.md): y_j(s)=x_j(8+j+s), common final moving time S=N−9=25978. Let r=4000 and use y_r as the feeder for an unobserved tail of width w. Although r is not certified cold at early times, it has certified ordinary-depth intervals and partially known parity, supplied by the same pinned-phase computation.

For this tail we need a slightly stronger reading of the [first-pulse lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/264f349a9ef887acbadad459ee9d20f0943c1052/abstract-concepts/gilbreath-moving-sparse-first-eligible-pulse-sharp.md). In a moving strip capped by h, suppose the boundary is in [0,h−1] after time a, not necessarily binary. If a cell stays hot at height h, tracing the larger parent backwards forces its history to be zero mod h. Repeated backward differences force the boundary to vanish mod h on all eligible dates. Hence the first nonzero boundary value at or after a+w removes height h everywhere, and the boundary bound prevents its reappearance. Any known odd boundary measurement certifies such a pulse. Nonbinary siblings are allowed.

Extend the prefix interval recurrence through each column's **own** final ordinary depth N+j−1. Nothing beyond the old available sample is required: row j reads row j−1 one step earlier. On column r even, at each even ordinary depth t, parity is known because all odd delays in (1+L)^t vanish mod 2. A reference tape with all unobserved launch parities set to zero therefore supplies exact pulses at those dates. Do not use its unmarked dates.

For each h define d_h as the last moving time at which the feeder upper bound is ≥h (use 0 if none). If the tail is capped at h by s, begin the h-erasure test at a=max(s,d_h). Over the waiting interval the preceding stage already keeps the feeder at most h, so the tail stays capped. After a the feeder is strictly below h. The first certified pulse at or after a+w erases h. Iterate 64 down to 2. This uses only the upper bound while the feeder is hot, not a guess about its exact values.

## Checks and replay recipe

Start from the code in the linked half-read certificate with q=2 and erasure class e=1. Use arrays of length N+4000 and replace each ordinary depth loop's upper endpoint N by N+j−1. Test the endpoint at N+j−1 instead of N. Keep the final column's upper array U and reference phase Z. For moving s=0,…,25978 let T=4008+s. Update d_h on U[T]≥h and mark a pulse exactly when T is even and Z[T]=1. Then:
```js
function finish(w){
 let s=0;
 for(let h=64;h>=2;--h){
   s=nextMarkedPulse(Math.max(s,d[h])+w);
   if(s>25978)return Infinity;
 }
 return s;
}
```
Here nextMarkedPulse takes the first pulse at or after the argument, or infinity. With w=224 the first erase is at 228, the second at 12108, and the final at 25916. At w=225 this calendar fails. The first 4,000 columns retain last possible hot depth 17,799. Waiting until the feeder is fully binary before starting the tail erasures instead certifies only 190 new columns. The alternate lane reads the 2,000 odd-index phases through column 3,999 and certifies 224 more, finishing at s=25939 and prime 352951. Note that 3,999 positive indices contain 2,000 odd ones.

The moving final time is the actual terminal half-gap apex of each column, not a simulated point after it. The result protects a finite block of the anchored leading wall under the stated cap and the supplied phase marks. It neither proves indefinitely renewed entry guards nor treats a local prime-window collision as a wall counterexample.
