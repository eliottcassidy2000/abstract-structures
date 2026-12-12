# Exact apex-flip diameters between prescribed degree strata

Delete the marked apex of an odd regular tournament on 2m+1 vertices, giving a near-regular tournament on 2m. Let H_S and H_T be prescribed sets of m high vertices (outdegree m); others have outdegree m−1. Write r=|H_S\H_T|=|H_T\H_S|, so 2r vertices change roles. In the metric allowing only triangle reversals through the marked apex in the completed board, the maximum distance over all source and target boards with these two partitions is exactly
    binom(2m,2) − m + r.
This gives fixed-partition diameter 2m(m−1) and whole-space diameter binom(2m,2). Moreover a pair attains its stratified diameter **if and only if** its agreeing arcs are a perfect matching from the unchanged high vertices to the unchanged low vertices, with no other agreements. For a specified source, extremal partners with that target partition are therefore counted by the matchings in a marked bipartite comparison bank.

## Proof

Apply the [exact apex-flip distance law](https://github.com/eliottcassidy2000/math/blob/df66816f98bf8535a0fa6d8d726d26f416b1fdf3/research/apex_triangle_exact_distance_locked_components.md): the distance is H+2(F−ν), with H the number of disagreeing unordered arcs, F the number of nontrivial disagreement components entirely one degree role in the source, and ν the maximum matching of shareable opposite-role components.

Let A=binom(2m,2)−H count agreeing arcs, considered with their common directions. Any unchanged vertex has signed agreement margin either +1 or −1: its disagreement contribution cancels in the sum of its two degree margins. Thus at least one agreement touches each unchanged vertex. Any changed vertex has agreement margin zero. A locked component has no changed vertices because divergence of the discrepancy graph could have only one sign there, yet sums to zero. Each of its vertices agrees on every one of the m comparisons to the opposite initial shore. If s vertices lie in locked components, their agreement degrees therefore give
    2A ≥ 2(m−r)−s + ms.
Each locked component has at least three vertices (it is a nonzero balanced discrepancy, so contains a directed cycle). Thus s≥3F. For m≥3 the inequality yields A≥m−r+3F and strictly overpays any 2F surcharge as soon as F>0. For m≤2 there are no locked components. Substitution gives the upper bound and shows equality requires zero surcharge components and exactly m−r agreements. In that case the agreement degrees are one on every unchanged vertex and zero elsewhere. Their margins force the matching to go from unchanged high to unchanged low.

For sharpness pick a cross-shore perfect matching in the source partition that separately matches the unchanged and changed vertices. Orient every matching arc from initial high to initial low. Orient the complement by Euler circuits, so its margins are all zero. This gives S. Obtain T by reversing the complement and the changed matching arcs, but keeping the unchanged matching arcs. It has the prescribed role partition. The disagreement graph is the full graph minus just the unchanged matching, hence connected and mixed in every nontrivial case; there is no surcharge. The same connectivity proves the converse of the equality characterization for any pair.

## A source can fail the extremal matching test

On ten vertices divide initial highs into A of size three and J of size two, and lows into B of size two and C of size three. Orient A and C as directed triangles. Put A→J, A→B, J→C, B→C, C→A. Order the two vertices in each of J and B with the first beating the second, and orient J→B except the arc from the second B vertex to the first J vertex. The high vertices have outdegree five and the lows four. However A sees only B by high-to-low arcs, so the even board has **no** fixed-partition diameter partner by Hall's obstruction. The formula is a maximum over both boards, not an eccentricity formula for each source.

One additional check: if S,T are independently uniform within their prescribed partitions, their expected disagreement count is binom(2m,2)/2+r/m−1/2. Inside a shore, symmetry gives probability 1/2 for either orientation. From high to low the probability is (m+1)/(2m), because the cross edges pointing that way number m(m+1)/2 in every near-regular board. Only pairs straddling both partitions contribute a correction, with (m−r)² such pairs with the same role orientation and r² with reversed role orientation. The expectation here is for disagreements, not for any nonzero buffer surcharge.

## Replay

```js
const text=console.log;

const edges=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const n=4,E=edges(n),D=new Map;
for(let b=0;b<2**E.length;b++){const out=Array(n).fill(0);E.forEach(([i,j],k)=>out[b>>k&1?i:j]++);if(out.every(x=>x===n/2||x===n/2-1))D.set(b,out);}
const best=[0,0,0];
for(const [x,ox] of D){const d=new Map([[x,0]]),Q=[x];for(let k=0;k<Q.length;k++){let y=Q[k],o=D.get(y);E.forEach(([i,j],h)=>{let [a,b]=y>>h&1?[i,j]:[j,i];if(o[a]===2&&o[b]===1){const t=y^(1<<h);if(!d.has(t)){d.set(t,d.get(y)+1);Q.push(t);}}});}
for(const [y,oy] of D){const r=ox.filter((x,i)=>x===2&&oy[i]===1).length;best[r]=Math.max(best[r],d.get(y));}}
const M=Array.from({length:10},()=>Array(10).fill(0));
const arrow=(a,b)=>{if(M[a][b]||M[b][a])throw Error("dup");M[a][b]=1;};
const join=(A,B)=>A.forEach(a=>B.forEach(b=>arrow(a,b)));
const A=[0,1,2],H=[3,4],B=[5,6],C=[7,8,9];
for(const Y of [A,C])Y.forEach((x,i)=>arrow(x,Y[(i+1)%3]));
arrow(3,4);arrow(5,6);
join(A,H);join(A,B);join(C,A);join(H,C);join(B,C);arrow(3,5);arrow(6,3);arrow(4,5);arrow(4,6);
const scores=M.map(row=>row.reduce((a,b)=>a+b,0)),Nb=B.concat(C).filter(y=>A.some(x=>M[x][y]));
if(String(best)!=="4,5,6"||String(scores)!=="5,5,5,5,5,4,4,4,4,4"||String(Nb)!=="5,6")throw Error("replay");
text({nearRegular:D.size,best,scores,Nb});

```
