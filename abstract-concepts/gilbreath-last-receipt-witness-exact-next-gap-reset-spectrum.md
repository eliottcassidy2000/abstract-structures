# The last Gilbreath receipt witness: exact next-gap reset spectrum

In the [last-receipt bracket](https://github.com/eliottcassidy2000/abstract-structures/blob/0a9339b4da23a6ffd5e5ea8cfbc8fd62621cf49f/research/gilbreath-last-prime-receipt-six-strips-reset-by-59.md), the actual prime 1,965,289 starts an allowed lift box; the [named lower witness](https://github.com/eliottcassidy2000/math/blob/b853ab0753fdb9ebe34d362963c98a1c1337d7bc/research/littlewood-gilbreath-receipt-synchronization-column-transfer.md) still differs from the true edge after 50 actual appends. This note varies only the **next half-gap**, letting it be any positive integer, and classifies the reset of these two edges (not of the whole lift box).

**Exact result.** After 50 actual appends the two edges differ only at depths 65, 66, 69, 70, with entries 0 versus 2 at each. They merge on the next append precisely for x = 1, 3, 5, …, 69. The 51st actual half-gap is 3, taking the anchor to prime 1,965,979. Thus this particular lower witness dies at 51 and cannot tighten the lower bound: the bracket for the full lift box remains [51,59].

**Certificate.** Write F_x(E)_0=x and F_x(E)_(j+1)=|F_x(E)_j−E_j|. For any two edges E,E', equality F_x(E)=F_x(E') holds exactly when F_x(E)_j=(E_j+E'_j)/2 at every differing old position j. Necessity is the equality of two distances; sufficiency follows by induction along the edge. Use the true edge after 50 appends as E. All four midpoints are 1. The sum of E_j over j<65 is 68, and E is zero at depths 65 through 69. The finite fold up to depth 65 sends x=0,…,69 to x mod 2. For x≥70 every prefix of this fold stays on the subtracting branch because the total is 68; its output is x−68≥2. Therefore all four tests give precisely the stated finite odd progression. Opposite parity alone would give false positives for every odd x≥71.

The 140-height replay below checks all values and makes the tail argument explicit. The original [binary-tail certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/0a9339b4da23a6ffd5e5ea8cfbc8fd62621cf49f/research/gilbreath-last-prime-receipt-six-strips-reset-by-59.md) establishes that both inputs agree beyond depth 77 (their parity register is the same and all heights there are binary). At each subsequent step the computed carry is binary at the last retained address. The previously common binary tail forces all future carry digits equal there, so the check does not truncate a possible late mismatch. The same argument verifies persistence of equality after the merge.

```js
const alt=[6,19,14,15,12,3,5,11,0,20,0,3,17,4,2,20,12,6,8,14,13,16,4,15,6,3,12,7,13,16,0,15,9,2,2,7,5,4,0,3,2,11,8,3,2,6,8,12,1,2,0,2,1,2,0,1,0,2,1,1,0,2,0,1,1,1,0,2,0,2,0,2,1,2,0,2,0,2];
const M=140,N=1967000,S=new Uint8Array(N+1),p=[];
for(let j=2;j<=N;j++)if(!S[j]){if(j>2)p.push(j);if(j*j<=N)for(let k=j*j;k<=N;k+=j)S[k]=1;}
const z=p.indexOf(1965289), a=new Uint8Array(M),b=new Uint8Array(M);
for(let i=1;i<=z;i++){
 b[0]=(p[i]-p[i-1])/2;
 for(let j=1;j<Math.min(i,M);j++)b[j]=Math.abs(b[j-1]-a[j-1]);
 a.set(b);
}
const last=q=>{let r=Array(64).fill(-1);q.forEach((v,j)=>{for(let h=2;h<=v;h++)r[h]=j;});return r.join();};
function step(e,x){let q=[x];for(let j=1;j<M;j++)q.push(Math.abs(q[j-1]-e[j-1]));return q;}
let e=[...a],f=[...alt,...e.slice(alt.length)];
if(e.some((v,j)=>(v^f[j])&1)||last(e)!==last(f))throw Error("invalid lift");
for(let t=1;t<=50;t++){
 const x=(p[z+t]-p[z+t-1])/2;e=step(e,x);f=step(f,x);
 if(e[M-1]>1||f[M-1]>1||e[M-1]!==f[M-1])throw Error("binary carry frontier");
}
const J=e.flatMap((v,i)=>v!==f[i]?[i]:[]);
if(J.join()!=="65,66,69,70"||J.some(i=>e[i]!==0||f[i]!==2))throw Error("support");
if(e.slice(0,65).reduce((s,v)=>s+v,0)!==68||e.slice(65,70).some(Boolean))throw Error("threshold");
for(let x=0;x<=69;x++)if(step(e,x)[65]!==x%2)throw Error("fold");
const x=(p[z+51]-p[z+50])/2;
if(x!==3||p[z+51]!==1965979||step(e,x).join()!==step(f,x).join()||step(e,x)[M-1]>1)throw Error("actual merge");
```

**Three independent archive links.**

- [Faithful tournament chord necklaces](https://github.com/eliottcassidy2000/math/blob/109d8615a4791e8c6d23baf650754de7f11e7e57/05-knowledge/results/session103_words_necklaces_20261029/necklaces/FAITHFUL_CHORD_NECKLACES.md): identifying the correct ordered cycle makes the chord register faithful; here retaining the four physical addresses, not just the discrepancy count, gives the exact merge test.
- [Pollock’s Chebotarev allocation polytope](https://github.com/eliottcassidy2000/math/blob/6366e02efbccf1555d74f11b30e15bca3a85fc3f/05-knowledge/results/slack_seminar_pollock_polynomial_targets_chebotarev_polytope_20261210.md): several constraints must hold for the same local choice. Likewise combine all midpoint demands on the *same* gap, rather than multiplying counts of passing gaps for each discrepancy.
- [The Zeckendorf Euler seam](https://github.com/eliottcassidy2000/math/blob/91ae13fe006a95b1b2fd39ffe08d58739eddf559/05-knowledge/results/curried_euler_zeckendorf_seam_20261209.md): store a boundary-response function until the other side arrives. Here the function of x is essential: parity describes the low region but loses the affine high tail.

The alternative starting edge is an integer lift of the receipt, not another consecutive-prime history. Neither the exact reset of the full lift box nor Gilbreath's conjecture is established.
