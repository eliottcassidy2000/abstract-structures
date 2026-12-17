# Exact pure-erasure feedback threshold for long cyclic intervals

Continue the [prime-radix adaptive read](https://github.com/eliottcassidy2000/math/blob/6744e661137faae9f187626762c9a6ab7e2d7a11/research/heraclitus_prime_radix_adaptive_read_equals_double_cover_plus_one.md) and the [repeat-window erasure threshold](https://github.com/eliottcassidy2000/math/blob/fbd4a4132963a1edd7f2364aaa0589709060d531/research/gilbreath-cyclic-lucas-erasures-at-the-window-stabilizer-threshold.md). Here the supports are all translates of a cyclic interval of size L, where N/2<L<N. Every physical start can be used once. The tape is arbitrary over an alphabet with at least two symbols; the observer reveals named sites. Flagged erasures are allowed, no wrong reports.

Put H=N−L, A=L−H+1=2L−N+1. The exact number of adaptive reads against at most f<L erasures is **f+2 for f<A, and f+3 for f≥A**. The second regime is absent at H=1. At f≥L there is no reliable recovery, since every window through one chosen site can be erased. Unlike the repeat-window threshold, the parameter here counts completions of the first clean read, not repeated copies of any support (the supports are all distinct).

**Upper bound.** Query distinct starts until one is clean. Its complement is an interval U of length H, and exactly A starts cover the whole of U. If any of these A starts returns clean, two clean reads have sufficed. Previously erased starts count once and are skipped. If all A completions erase, the remaining windows meeting U intersect it in a proper prefix or a proper suffix (or not at all); each length 1,...,H−1 occurs exactly once on either side. To see this, complement a window to another H-interval. Unless equal to U or disjoint from U, their overlap is one end of U because 2H<N. On each side read by descending length, skipping earlier erasures, until the first clean prefix and first clean suffix. The remaining number of erasures after paying for the A completions is at most f−A≤H−2. If e1 and e2 preceding failures were charged to the two lists, their successful lengths sum to at least 2(H−1)−e1−e2≥H. They cover U. At most three clean reads and f failed reads were used.

**Lower bound.** Spend all f erasures before returning any clean report to force f+2: no single interval covers the carrier. For f≥A, instead answer the first read clean and erase every attempted window covering its whole complement. Some partial window must be asked after at most A such erasures. Return it clean, then erase the next f−a queries if a erasures have been used. At that point f+2 reads have occurred but the two clean windows did not cover the carrier. If the strategy stops sooner it still cannot identify an unchecked site. The all-zero replies on returned windows certify the indistinguishable alternatives.

**Same size, different gap.** In radix 3 on nine sites, depth 5 supplies {0,1,2,3,4,5}, so the optimal pure-erasure budgets for f=0,...,5 are 2,3,4,5,7,8. Depth 7 supplies {0,1,3,4,6,7}, the complement of one residue class. Every support has three physical aliases; after the first clean query, six physical starts of the other two types complete it. Hence that shape needs f+2 throughout, so the last two budgets are 6 and 7. The same support size and identical fixed budget ceil(9(f+1)/6) do not imply the same adaptive budget.

Archive draws: [simplex convolution](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_mod6_20260917_scaffolding_audit.md) suggests splitting a capacity into two ends and keeping the slack; [ordered Collatz guard carries](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_guards_20260921_synthesis.md) distinguish histories with the same final budget; [archived Bott/Wythoff analogies](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md) motivate testing equal periods against physical placements, not claiming a transfer. This is an indexed-window theorem, not a Gilbreath wall result.

## Small minimax replay

```js
for(let N=3;N<=10;N++)for(let L=(N>>1)+1;L<N;L++){
 const all=(1<<N)-1,W=Array.from({length:N},(_,i)=>Array.from({length:L},(_,s)=>1<<((i+s)%N)).reduce((a,b)=>a|b)),C=new Map();
 function g(B,U,f){
  if(!U)return 0;
  const key=(B*(all+1)+U)*N+f;
  if(C.has(key))return C.get(key);
  let z=99;
  for(let Q=B;Q;Q&=Q-1){
   const b=Q&-Q,i=31-Math.clz32(b);if(!(U&W[i]))continue;
   const s=g(B^b,U&~W[i],f),e=f?g(B^b,U,f-1):0;
   z=Math.min(z,1+Math.max(s,e));
  }
  C.set(key,z);return z;
 }
 for(let f=0;f<L;f++)if(g(all,all,f)!==f+2+ +(f>=2*L-N+1))throw Error([N,L,f]);
}
```
