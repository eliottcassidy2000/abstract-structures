# Connected even-path rank-three model: exact prime and root minimum

**Proved for the connected even-subdivision subclass of saturated three-clock fixtures, first two shores nonblind, pairwise-coprime clock counts, residual rank three and q>=2.** The third-shore labels can be arbitrary, not necessarily facial. Extends [Euclid's planar-Laplacian construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/81f05a8350f1f6b763cb711dd3e3db819918c8c3/research/euclid-project03-planar-dual-laplacian-overlap-228-root-torsion.md) and [Neményi's shared-hub polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6ab178219c3e0288c48c45eb90ecb9cd07523962/research/nemenyi-project03-shared-hub-theta-sharp-minor-and-280-root-fixture.md).

The simultaneous minima are prime **102121** and **224 physical nonpivot roots**. The old disjoint rank-three minimum was 404969 and 444 roots; the connected even-path subclass has a different metric bound.

## All-color cotree envelope

Let G be a connected graph of cycle rank r, each edge a named even path of length 2l_e whose original endpoints lie on the first shore. B=sum l_e. Project the signed alternating third labels on the path to any r visible residual coordinates, calling the resulting row v_e. Its positive and negative masses separately are <=l_e. Let C be the integral cycle basis matrix of G formed by a spanning tree. The selected residual minor is det(CV).

For |S|=r, det C[:,S] is zero unless E\S is a spanning tree, and is ±1 otherwise. Indeed restriction of an integral circulation to cotree edges is an integral isomorphism for a tree complement; if the complement has a cycle then restriction has a kernel. By Cauchy-Binet and the signed-incidence-polytope minor bound, |det V[S,:]|<=prod_{e in S} l_e. Consequently

    |det(CV)| <= sum_T spanning tree prod_{e not in T} l_e.

This holds for arbitrary color assignments, not only the two facial labels. If G is planar, the cotree sum is the weighted spanning-tree polynomial of the planar dual G*, and the facial construction attains it. For connected rank three every G is planar: delete leaves, contract bridges and suppress degree-two vertices (all preserve planarity equivalence); unless a single circle remains, the resulting core has minimum degree >=3 and hence at most 2(r-1)=4 vertices. Loops and parallel edges preserve the possibility of planar drawing of the underlying simple graph on at most four vertices. Thus the dual has exactly four vertices, with weighted nonloop sum <= B. Its Laplacian has three nonzero eigenvalues summing to <=2B, and the weighted matrix-tree theorem gives

    |det(CV)| <= (2B/3)^3 /4 = 2 B^3/27.

The bound is sharp over equal positive weights on the six edges of K4; it is twice the disjoint envelope. The derivation extends to every planar rank r as (2B/r)^r/(r+1), but equality at positive uniform complete-dual weights can occur only when the dual can have all pairs adjacent (r<=3 for planar duals).

## Arithmetic fence

The two shores contain B+1-r=B-2 and B nonblind vertices. Thus m>=B-1,n>=B+1. Put Q=(p-1)/(mn)=t q h>=8, since h>=4. If any p-primary Smith factor exists at full residual rank three, all nonzero maximal minors are divisible by p. Therefore

    p>=Q(B²-1)+1,     27p<=2B³.

Here B>=3, and for p<=102121 the first inequality with Q=8 forces B<=112. For every 3<=B<=112, Q>=9 violates the second inequality; also Q=8 forces B>=108. Hence Q=8, t=1,q=2,h=4. Both counts odd and coprime, with m>=107,n>=109. Exhaust the smaller candidates using B<=min(m+1,n-1). Exactly four pass: 93305,96793,98537,100345. All composite by trial division. P=102121 is prime. Since 2*111³<27*P, every fixture at this or any larger prime needs B>=112, so attaining it gives simultaneous minima.

## Literal attainment

Set m=111,n=115,h=4,q=2, p=1+8mn=102121. In dual K4 use edge weights on 01,02,03,12,13,23 respectively (14,16,25,23,17,17). Sum B=112. The grounded Laplacian is
```
[54,-23,-17]
[-23,56,-17]
[-17,-17,59]
```
with determinant 102121, so Smith (1,1,p) by primality. The primal tetrahedron has corresponding complementary edge weights. Allocate its four original vertices and all internal first-shore vertices, right vertices and face labels in the CRT charts. There are 224 distinct nonpivot roots, exactly 110 first-shore vertices and 112 second-shore vertices. All 672 Teichmüller labels checked.

## Exact replay
```js
const p=102121,m=111,n=115,h=4,Q=(p-1)/2;
const ck=x=>{if(!x)throw Error("check")};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true};
ck(8*(113**2-1)+1>p);
for(let B=3;B<=112;B++){
 ck(27*(9*(B*B-1)+1)>2*B**3);
 if(B<108)ck(27*(8*(B*B-1)+1)>2*B**3);
}
let small=[];
for(let a=107;8*a*109+1<p;a+=2)for(let b=109;8*a*b+1<p;b+=2){
 if(gcd(a,b)!==1)continue;
 let P=8*a*b+1,B=Math.min(a+1,b-1);
 if(27*P<=2*B**3){ck(!prime(P));small.push(P)}
}
ck(small.length===4&&prime(p)&&2*111**3<27*p&&p===8*m*n+1);
const edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const w=[14,16,25,23,17,17],faces=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];
let rows=[],left=5,right=1,R=Array.from({length:4},()=>Array(4).fill(0));
for(const [u,v] of edges){
 let a=faces.findIndex(g=>g.some((x,i)=>x===u&&g[(i+1)%3]===v));
 let b=faces.findIndex(g=>g.some((x,i)=>x===v&&g[(i+1)%3]===u));
 let l=w[edges.findIndex(g=>g.includes(a)&&g.includes(b))];
 let path=[u+1,...Array.from({length:l-1},()=>left++),v+1];
 for(let t=0;t<l;t++){rows.push([path[t],right,a],[path[t+1],right,b]);right++;R[a][a]++;R[a][b]--;R[b][a]--;R[b][b]++}
}
let M=R.slice(1).map(r=>r.slice(1));
const det=M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
ck(det===p);
const pow=(a,b,m)=>{a=BigInt(a);b=BigInt(b);m=BigInt(m);let x=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)x=x*a%m;return x};
ck(pow(7,p-1,p)===1n&&[2,3,37,5,23].every(f=>pow(7,(p-1)/f,p)!==1n));
const z=pow(7,p,BigInt(p)**2n),inv=(a,b)=>{for(let i=1;i<b;i++)if(a*i%b===1)return i;throw Error("inverse")};
const ms=[m,n,h],A=rows.map(r=>r.reduce((s,v,i)=>s+v*(Q/ms[i])*inv(Q/ms[i]%ms[i],ms[i]),0)%Q);
ck(rows.length===224&&new Set(A).size===224&&!A.includes(0)&&left===111&&right===113&&z===4444305927n);
for(let j=0;j<rows.length;j++){const x=pow(z,A[j],BigInt(p)**2n);for(let i=0;i<3;i++){let H=(p-1)/ms[i];ck(pow(x,H,BigInt(p)**2n)===pow(z,H*rows[j][i],BigInt(p)**2n))}}
```

## Three archive transfers

- [May bucket balance as half-line conservation](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/bucket-balance-as-half-line-conservation.md): separate physical half-line counting from the involution pairing; the cotree polynomial counts each shared physical path only once.
- [Even graphs as parity-dual addresses](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/even-graphs-as-parity-dual-addresses-codex-s101.md): retain incidence before scalarization; Cauchy-Binet isolates precisely the independent cotree supports.
- [June S71 arc-cube score compression boundary](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/invariants-as-arc-cube-functions-the-compression-and-the-parity-split-of-k8.md): a statistic can be complete at one small size but fail at the next. Rank three has universal planarity and exact complete-dual trace extremum; at larger rank the scalar trace bound is no longer a planar support certificate. The claimed LRC analogy in that older note is not imported.

This result is not a universal minimum for all three-clock matrices: odd paths, arbitrary core bipartite branch placements, disconnected graphs and additional ranks have separate costs. No global shtuka claim.
