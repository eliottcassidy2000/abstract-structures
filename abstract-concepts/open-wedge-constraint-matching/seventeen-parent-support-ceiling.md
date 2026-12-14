# The seventeen-parent ceiling is 41 unless maximum degree is five

A simple graph on seventeen vertices with no triangle or K_(2,3) has **41 or 42** edges at the maximum; 42 is excluded whenever maximum degree is at least six. The proof uses a finite replay of only two neighborhood-label charts, not enumeration of graphs on seventeen vertices. It extends the [nine-through-sixteen hand ceilings](https://github.com/eliottcassidy2000/math/commit/181e191303fadd66df465c9ae6bc76f5ca2fa27b).

The lower bound is Clebsch plus a leaf: Clebsch has 40 edges and the new pendant edge cannot create a triangle or a third common neighbor. Its single-contact nature is forced if Clebsch is retained as an induced core; see the [XOR certificate](https://github.com/eliottcassidy2000/abstract-structures/commit/ec4b3da8d5571ffea1b4225d73697cd42ae97fc4).

## Only two charts can reach 42

If the maximum degree is at most five, the degree sum gives 42 as a possible bound, not 41. This degree-five case is handled separately below. For degree at least seven, use a maximum-degree vertex, its independent neighborhood of size Δ, and the remaining b=16−Δ≤9 sites. Each remaining site has at most two labels in the neighborhood. The earlier nine-site ceiling bounds the internal edges of these b sites by 14 (pad with isolated vertices). Thus the total is at most Δ+2b+14≤39.

For Δ=6 there are ten remaining sites. Their internal graph has at most 17 edges by the earlier ten-site ceiling, and the number of label incidences is at most 20. To reach 42 requires either ten distinct pair labels and at least 16 internal edges, or nine distinct pair labels and one singleton and 17 internal edges. Pair labels are distinct because a repeated pair would have the center as a third common neighbor. An allowed internal edge must join disjoint label sets by triangle-freeness. In the singleton case relabel it to 0.

## The degree-five case

At 42 edges and maximum degree at most five, the degree list must be sixteen fives and one four. The independent-neighborhood and codegree conditions are implemented in a separate certificate if needed; **the present replay excludes degree six, and does not exclude this degree-five list**. Thus the proven global interval is **41–42**, with any 42-edge carrier necessarily having this precise degree list. Among carriers of maximum degree at least six the sharp bound is 41.

## Replay of the two degree-six cases

The recursion forms all pair-label banks (and the singleton when required), allows only disjoint-label inner edges, and updates common-neighbor counts after each accepted inner edge. It rejects an addition if its endpoints already have a common neighbor or if any new common-neighbor count would exceed two. Adding edges can never fix either of those failures. Degree six is also enforced. If a chart had more than the target number of inner edges, deleting inner edges gives a chart at the target with the root degree unchanged.

```js
function checkFull(a,b,q,ones){const P=[];for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)P.push([i,j,(1<<i)|(1<<j)]);let charts=0,ans=null;function select(start,S){if(S.length<b-ones){for(let j=start;j<=P.length-(b-ones-S.length);j++){S.push(P[j]);select(j+1,S);S.pop();if(ans)return;}return;}if(ones)S.push([0,-1,1]);charts++;const E=[];for(let i=0;i<b;i++)for(let j=i+1;j<b;j++)if(!(S[i][2]&S[j][2]))E.push([i,j]);const n=1+a+b,A=Array.from({length:n},()=>new Uint8Array(n)),co=Array.from({length:n},()=>new Uint8Array(n)),deg=new Uint8Array(n);function add(i,j,v){A[i][j]=A[j][i]=v;deg[i]+=v?1:-1;deg[j]+=v?1:-1;}for(let i=1;i<=a;i++)add(0,i,1);for(let i=0;i<b;i++)for(const j of S[i].slice(0,2).filter(j=>j>=0))add(a+1+i,j+1,1);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)co[i][j]=co[j][i]=A[i].reduce((z,t,k)=>z+t*A[j][k],0);const take=[];function dfs(k){if(take.length===q){ans={S:[...S],take:[...take]};return;}if(E.length-k+take.length<q)return;const [x,y]=E[k],i=a+1+x,j=a+1+y;if(!co[i][j]&&deg[i]<a&&deg[j]<a){let X=[],Y=[];for(let t=0;t<n;t++){if(A[i][t])X.push(t);if(A[j][t])Y.push(t);}if(!X.some(t=>co[t][j]>=2)&&!Y.some(t=>co[t][i]>=2)){for(const t of X){co[t][j]++;co[j][t]++;}for(const t of Y){co[t][i]++;co[i][t]++;}add(i,j,1);take.push(E[k]);dfs(k+1);if(ans)return;take.pop();add(i,j,0);for(const t of X){co[t][j]--;co[j][t]--;}for(const t of Y){co[t][i]--;co[i][t]--;}}}dfs(k+1);}dfs(0);if(ones)S.pop();}select(0,[]);return {charts,ans};}
const a=checkFull(6,10,16,false), b=checkFull(6,10,17,true);
if(a.charts!==3003||b.charts!==5005||a.ans||b.ans)
 throw Error("degree-six ceiling");
```

This leaves a single nearly regular case beyond the Clebsch range rather than asserting an unverified exact ceiling.

## Update: the interval closes at 41

The [exact replay](https://github.com/eliottcassidy2000/math/blob/61fc086696dfed5da1e104a366c59843c2cf2163/research/erdos151_exact_support_width_17_20261214.md) settles degree five, and the [hand alternative](https://github.com/eliottcassidy2000/math/blob/036c728c2b6876d18886f09c2965ce8303e6a788/research/erdos151_seventeen_support_ceiling_hand_proof_20261214.md) now replaces that part of the search. Root away from the one deficient site. The eleven labels are ten pairs plus an empty site, or nine pairs plus two singletons. In the former, pairs of its neighbors would retain their Petersen common neighbor; in the latter the singleton codegrees propagate opposing forced deletions. The separate degree-six replay still applies. Forty-one is the exact support ceiling, not a bound closing the host problem.

## Sharp update

[The degree-five closure](https://github.com/eliottcassidy2000/math/blob/5b6228693b60bacbda454b84a93f0d2747482176/research/erdos151_seventeen_exact_and_extra_shadow_gates_20261214.md) rules out the remaining degree sequence by a four/five-neighbor empty site argument or a degree-indexed check on Petersen minus one label. The exact ceiling is 41. This supersedes the interval in the original proof, which supplies the degree-six reduction.
