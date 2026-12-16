# Critical pole sets with prescribed occupancy on a named line

The [critical-pole theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2368240c9075dac72874f2256399bd3a05a1611d/sources/gauss-project04-critical-pole-secants-and-sharp-trace-threshold.md) says that the first possible trap budget for two individually pole-faithful traces is q²+1−s, where s is the number of points lying on no pole secant. The [unconditioned law](https://github.com/eliottcassidy2000/abstract-structures/blob/db5ce1bc571ee34b95f29b7d7bbfd0263af081e0/translations/absolute-shtuka/project04-critical-pole-nuclei-generic-threshold.md) makes s=0 typical. Here is the law **after conditioning on exactly m poles lying on a fixed line**, including a sharp change between two and three off-line poles.

Fix a line L in PG(2,q), take 2≤m≤q−1, and put n=q−m. Choose uniformly and independently an m-set on L and an n-set in its affine complement. Every such pole set spans the plane. Every nucleus is off L because L is already a secant.

## Exact first and second moments

Write C(a,b) for a binomial coefficient, and let D(a,b) count b nonattacking rooks on an a by a board with its main diagonal prohibited. Inclusion–exclusion gives
`
D(a,b) = Σ_{i=0}^b (−1)^i C(a,i) C(a−i,b−i)^2 (b−i)! .
`
Set
`
Z = C(q+1,m) C(q²,n)
A = C(q+1,m) (n+1) (q−1)^n
B = C(q,m−1) D(n+1,n)
    + C(q,m) [D(n,n) + (q−2) D(n,n−1)] .
`
Then E[s] = q² A/Z and E[C(s,2)] = C(q²,2) B/Z.

**One center.** Each of the m poles on L occupies a different line through a proposed center X. Of the n+1 surviving lines, choose n to contain the other poles. Each chosen line has q−1 off-L points other than X. This yields A.

**Two centers.** Let X,Y be off L, and write Z₀=XY∩L. The q other lines through each center form a q by q grid indexed by the points of L excluding Z₀. Equal indices meet on L, so the diagonal is forbidden to affine poles. Whenever an L-pole occupies a non-Z₀ index, remove both its row and its column. If Z₀ is an L-pole, the remaining grid has n+1 rows, n+1 columns, and n affine poles must lie in it. If Z₀ is not a pole, the grid has n rows and n columns; there are either n rooks or n−1 rooks and one pole on XY (q−2 choices after excluding X,Y,Z₀). This gives the three terms of B. The named line changes the previous permutation tiling into a partial derangement board, not just a smaller unconditioned probability space.

## Three off-line poles already change the typical threshold

For fixed n≥3 and q→∞ through prime powers,
`
Pr(s>0) ~ (n+1)! q^(2−n),      Pr(s=1 | s>0) → 1.
`
Indeed A/Z=(n+1)(q−1)^n/C(q²,n). Also B divided by C(q+1,m) stays bounded: the coefficients of its two terms after division are m/(q+1) and (n+1)/(q+1), and the only growing factor inside the bracket is q−2. Thus E[C(s,2)]=O_n(q^(4−2n)), which is o(E[s]); the two Bonferroni bounds give the result. In particular at n=3 the exceptional probability is **24/q + O(q⁻²)** and the second factorial moment E[C(s,2)] is **240/q² + O(q⁻³)**, using D(4,3)=44, D(3,3)=2 and D(3,2)=9.

With exactly two poles off L, the [two-line result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4fa3df4513b222d210c5fb8a6a17997556fe858c/sources/project04-critical-two-line-poles-affine-deletion-deck.md) gives s=6 if their join meets an L-pole and s=2 otherwise. In this conditioned ensemble the first case has probability (q−2)/(q+1), tending to one. Thus changing the occupancy by one pole changes the typical first trapping budget from q²−5 to q²+1. For fixed m instead of fixed n, the formulas show the same asymptotic exceptional probability as in the unconditioned model: sqrt(2π/e) q^(7/2)e^(−q); use (q−m)!/q^(q−m) ∼ q!/q^q, and the same factorial ratio bounds the second moment relative to the first by O_m(q^(7/2)e^(−q)).

This is a local geometric readout, not a global height estimate. The archive's [fixed Ferrers slot](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/guarded_ternary_ferrers_decimal_metagraph_collatz_20261209.md) and [fixed named wheel contact](https://github.com/eliottcassidy2000/math/blob/4b09c7edf74ecf168b3746bd69bd55ff9480cdb5/research/gilbreath-3617-rail-one-prefix-contact-and-naked-thresholds.md) give the relevant distinction: the marked region changes which matches can coexist.

## Replay

The direct prime-field census below verifies both moments in 106,785 pole sets. The board proof works over any finite field.

```js
const C=(n,k)=>k<0||k>n?0:k===0?1:Math.round(C(n-1,k-1)*n/k);
const fac=n=>n===0?1:n*fac(n-1);
const rook=(a,b)=>Array.from({length:b+1},(_,i)=>(-1)**i*C(a,i)*C(a-i,b-i)**2*fac(b-i)).reduce((s,x)=>s+x,0);
function audit(q,m){
 const n=q-m,V=q*q+q+1,mod=x=>(x%q+q)%q;
 const P=[[0,0,1],...Array.from({length:q},(_,i)=>[0,1,i]),...Array.from({length:q*q},(_,i)=>[1,Math.floor(i/q),i%q])];
 const X=P.map((_,i)=>1n<<BigInt(i)), full=(1n<<BigInt(V))-1n;
 const L=P.slice(0,q+1).map((_,i)=>i), A=P.slice(q+1).map((_,i)=>i+q+1);
 const S=P.map(([a,b,c])=>P.map(([d,e,f])=>{
   const u=b*f-c*e,v=c*d-a*f,w=a*e-b*d;
   return P.reduce((s,[x,y,z],i)=>mod(u*x+v*y+w*z)===0?s|X[i]:s,0n);
 }));
 const choose=(B,k,fn)=>{const J=[];function walk(i){if(J.length===k){fn(J);return;}for(;i<=B.length-k+J.length;i++){J.push(B[i]);walk(i+1);J.pop();}}walk(0);};
 const h={};let N=0,M1=0,M2=0;
 choose(L,m,U=>choose(A,n,W=>{let unseen=full;const J=U.concat(W);for(let j=0;j<J.length;j++)for(let i=0;i<j;i++)unseen&=~S[J[i]][J[j]];let s=0;for(;unseen;unseen&=unseen-1n)s++;h[s]=(h[s]??0)+1;N++;M1+=s;M2+=s*(s-1)/2;}));
 const g=C(q+1,m)*(n+1)*(q-1)**n;
 const b=C(q,m-1)*rook(n+1,n)+C(q,m)*(rook(n,n)+(q-2)*rook(n,n-1));
 if(N!==C(q+1,m)*C(q*q,n)||M1!==q*q*g||M2!==C(q*q,2)*b)throw Error(JSON.stringify({q,m,N,M1,M2,g,b,h}));
 return {q,m,N,M1,M2,h};
}
const result=[[3,2],[5,2],[5,3],[5,4],[7,5]].map(([q,m])=>audit(q,m));
if(result.reduce((s,r)=>s+r.N,0)!==106785)throw Error('total');
console.log(result);
```
