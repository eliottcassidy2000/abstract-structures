# Sparse dyadic append certificates and the joint-atom floor at onset

## Gilbreath: stop the full integer replay at the binary row

Use right-endpoint indexing on the half-gaps between odd primes. When an additional half-gap (g) is appended, its new fringe is obtained by folding (xmapsto |x-c_j|) against the old rightmost entry (c_j) at each consecutive depth (j). For an initial wall value 1, the extended wall remains 1 if the terminal half-gap fringe entry is 0 or 1. Pull the integer interval ([0,1]) back through the folds in reverse. Pulling back ([0,M]) through the fold at (c) gives all of ([0,M+c]) if (c≤ M+1): the two integer intervals touch or are adjacent. Thus a sufficient certificate is
[
g-1≤ sum_j c_j,qquad c_j≤ 1+sum_{ell>j}c_ellquad	ext{for every }j.
]
Equivalently, the total budget must meet the maximum of (g-1) and all (P_j+2c_j-1) with (c_j>1), where (P_j=sum_{ell<j}c_ell). Binary entries incur no new debt. This is an append-by-append induction, not a model for prime adjacency.

At a binary base row (b(i)), the entry (t) depths later is (D_t(i)=igoplus_{usubseteq t}b(i-u)), with (u) ranging over bit submasks. For (m=2^k) and (0≤ t<m), splitting the submasks by their high bit gives (D_{t+m}(i)=D_t(i)oplus D_t(i-m)). Write (X=(D_t(i))_{t<m}), (Y=(D_t(i-m))_{t<m}), and let (a=|X|, b'=|Y|). The budget across (2m) consecutive binary rows is exactly
[
 |X|+|Xoplus Y|=b'+2|operatorname{supp}(X)setminusoperatorname{supp}(Y)|.
]
If only the populations are known, the exact possib≤ budgets are (b'+2j) for (max(0,a-b')≤ jlemin(a,m-b')). The two Pascal maps are unit triangular over F₂ on disjoint input blocks of length (m), so arbitrary (X,Y) can be independently realized, not necessarily by primes. In particular, even (a=b'=m/2) permits a factor-three range.

The exact prime replay below starts from a sieve up to 30,000,000 and constructs full integer rows only down to the first globally binary row, at depth 161. Counting depth 161 itself leaves 12 appends to check. Their sparse certificates use 32 distinct base-row positions in total; the largest additional depth required is 8. The script counts 1,857,857 appends including the initial 5, directly certified by the gap pair 1,2. It does not read a full row beyond 161. This refines the full-depth replay in [Littlewood's audit](https://github.com/eliottcassidy2000/math/blob/1ce0ae708a491a135ae47ae9de2bc758a729dd03/research/littlewood-gilbreath-full-append-interval-through-30-million.md), but proves nothing about the remaining infinite range.

```javascript
console.log((function () {
const N=30000000,S=new Uint8Array(N),p=[];for(let n=2;n<N;n++)if(!S[n]){p.push(n);for(let j=n*n;j<N;j+=n)S[j]=1}
const G=p.slice(2).map((x,j)=>(x-p[j+1])/2), L=G.length-1; let row=Int32Array.from(G.slice(0,L)), pre=new Int32Array(L),need=Int32Array.from(G.slice(1),x=>x-1),r=0;
let pass=0;
function advance(){for(let i=L-1;i>r;i--)row[i]=Math.abs(row[i]-row[i-1]);row[r]=0;r++}
while(row.some(x=>x>1)){for(let i=r;i<L;i++){const a=row[i];if(a>1)need[i]=Math.max(need[i],pre[i]+2*a-1);pre[i]+=a}advance()}
const out=[],slots=new Set();let max=0;for(let i=0;i<L;i++){let w=pre[i]+row[i];if(w>=need[i])continue;let j=1,read=new Set([i]);for(;j<=16&&w<need[i];j++){if(i-j<r)throw [i,j];let a=0;for(let u=j;;u=(u-1)&j){a^=row[i-u];slots.add(i-u);read.add(i-u);if(!u)break}w+=a;}if(w<need[i])throw [i,j,w];max=Math.max(max,j-1);out.push({p:p[i+2],next:p[i+3],depth:j-1,baseSlots:read.size});}return {depth:r,n:L+1,residual:out.length,max,baseSlots:slots.size,out};
})());
```

## High singleton floor: exact maximum joint atom floor at first plateau

Let the root be fair, (ein[1/4,1/2]) the lower bound on each report's singleton Bayes error, and (delta) the largest total variation between a root–report-pair law and the law made conditionally independent at that pair's matched marginals. Use the high-floor envelope and its onset of [Cauchy's calculation](https://github.com/eliottcassidy2000/math/blob/a0d8bb99bddf5a1a94b29ea440fb5b249ef44903/research/cauchy-broadcast-pair-tv-positive-floor-joint-envelope.md). At its first plateau radius (delta=u=1/2-e), the largest attainab≤ minimum atom of the root and three queried bits is ((4e-1)/16). This is also the upper bound at every radius for optimizers with the same gap.

Indeed the branch likelihood-vector inequality bounds the gain by ((t_B+t_C)/4) for continuation contrasts (t_B,t_Cle1-2e). One way to see it: for either continuation, the two row signed likelihood vectors add to its singleton vector, so the absolute difference of their L¹ norms is at most the L¹ norm of the singleton vector. Applied to the improvements over just reading the starter, the row-gain difference has magnitude at most (t/2) (also use that both improvements are nonnegative). Comparing the adaptive policy with each of the two fixed policies and averaging gives the bound. Therefore a gap (u>0) forces both contrasts (1-2e); the best fixed score is at least (1-e) by a singleton. The adaptive error is at most (	au=2e-1/2). If each of the sixteen atoms is at least (ho), every terminal transcript gives the wrong root mass at least (2ho), since one report is unread. The four transcripts force (hole	au/8).

For equality let (R,A) be independent fair bits. In branch (A=0), (B) independently copies (R) with error (	au), whi≤ (C) is an independent fair bit; swap (B,C) in branch 1. Adaptive accuracy is (1-	au). Each fixed pair scores (1-e): for (AB) and (AC) only one branch discriminates; for (BC), opposites tie, whi≤ equal outcomes favor their common bit. The conditional checkerboard amplitudes of (AB,AC) are (u/2) and of (BC) are (u^2), giving joint TVs (u,u,2u^2). The least atom is (	au/8). The endpoint (e=1/2) reduces to the uniform law. At (e=3/8) the earliest radius is (1/8), scores are (3/4) and (5/8), and the least atom is (1/32).

Compare [Neményi's uniform-mass envelope and TV threshold](https://github.com/eliottcassidy2000/math/blob/5564553bfa4848c008ea189f70a626a0e93ec6cd/research/nemenyi-two-read-full-support-floor-envelope.md); the leaf count is a direct proof of the support limit at the high-floor onset.
