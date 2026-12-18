# Two neighboring square seams keep an exact residue register

Start from the [one-seam chord tournament and path recurrence](https://github.com/eliottcassidy2000/math/blob/a14b29e538ad8ae032f4e13a2599441c34cb1613/research/heraclitus-radius-tip-chord-gauss-cap-square-jumps-chan-pak.md). Keep both departing matchings, at s=k² and t=(k+1)², k≥2, on labels I=[2,t−2]. Reverse the matching edges in an otherwise transitive tournament, preserving the seam label. Using I rather than all positive labels≤t loses no Hamilton information: omitted extremes are forced leading/trailing transitive vertices.

## Exact path decomposition of the marked edges

Put δ=t−s=2k+1. The two seam maps on their domains are x↦s−x and x↦t−x, with loops omitted, and on residues both induce the involution r↦s−r mod δ. Each residue orbit is exactly one connected component of the undirected, two-colored reversed-edge graph. It is a path, possibly a singleton. Hence the graph has exactly k+1 components: k two-residue paths and one one-residue path.

To prove connectivity, take any x,x+δ in I. The middle label y=s−x=t−(x+δ) is also in I since the t-reflection preserves all of I. The two named edges connect x to x+δ through y. If y equals either endpoint, the one nonloop edge still connects them. This connects all labels in each residue class; the t-reflection connects the two classes of each nonfixed orbit. Degree is at most two. A cycle would alternate the distinct colors and contains an even number of edges. Iterating any two consecutive moves in its cyclic order acts as the same translation ±δ until return, which cannot close a nonempty cycle on the integers.

Let n=t−3=qδ+r with 0≤r<δ. Every residue class has q or q+1 labels. The t-reflection bijects the two classes of each two-residue orbit, so the associated path has length in vertices 2q or 2q+2, never 2q+1. The fixed residue 2^(-1)s mod δ has q+η labels, where η=1 if that residue lies among the r classes of size q+1. Exactly (r−η)/2 two-residue paths have 2q+2 vertices. At k=3 the paths have order 1,4,4,4; at k=4 the orders are 2,4,4,6,6.

## Triangles and Hamilton paths respond differently

The mixed change in the number of directed triangles is particularly simple. Write ε_s(x) for the outdegree change at x after reversing only its s-matching edge: −1 at the lower endpoint, +1 at the higher, 0 if unpaired. Define ε_t analogously. Since directed triangle count is binom(n,3)−Σ_x binom(d⁺(x),2), the exact cross term is −Σ_x ε_s(x)ε_t(x). For k≥4 each x in [2,s−2] contributes except the one integer midpoint of the two seams. The signs disagree at exactly k integers strictly between s/2 and t/2. Thus the mixed term is −(k²−2k−4). At k=3 the term is zero, and the two triangle contributions add exactly.

But at k=3 adding the earlier seam to the later one increases directed triangles from 36 to 42 and *decreases* the Hamilton-path count from 496,479 to 476,093. This compares the same label set and keeps both seams marked. So the path register cannot be treated as independent nonnegative corrections to the one-seam count. The residue decomposition describes the moved edges, not all edges of the tournament.

```js
function audit(k,which){
 const s=k*k,t=(k+1)**2,n=t-3;
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>
   i!==j && ((i<j)!==!!(((which&1)&&i+j+4===s)||((which&2)&&i+j+4===t)))));
 let cyc=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let l=j+1;l<n;l++)
  if(A[i][j]===A[j][l]&&A[j][l]===A[l][i])cyc++;
 if(k>3)return [cyc,null];
 const dp=new Float64Array((1<<n)*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m*n+i])for(let j=0;j<n;j++)
  if(!(m>>j&1)&&A[i][j])dp[(m|1<<j)*n+j]+=dp[m*n+i];
 return [cyc,dp.slice(-n).reduce((a,b)=>a+b)];
}
for(const k of [2,3,4])console.log(k,[1,2,3].map(w=>audit(k,w)));
```

This closes the exact two-seam mark decomposition and gives a monotonicity obstruction. A general compressed Hamilton-path recurrence for the two-seam family remains open here, as does Chan–Pak.
