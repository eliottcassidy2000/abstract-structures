# Oriented distance and the first-order discounted overlap gap

[Discounted path laws approach the circulation polytope](https://github.com/eliottcassidy2000/math/blob/2d2b49dee2237d1caf3e61f9aa027b64b928fc8d/research/riemann-gilbreath-overlap-discounted-flow-hausdorff.md), while [Shannon's first variation](https://github.com/eliottcassidy2000/abstract-structures/blob/75d0b0b395724d988847bb658b2e940210b0c8ce/abstract-concepts/shannon-gilbreath-discounted-convex-hull-first-variation.md) identifies their convex-hull coefficient with a signed-flow problem. [Erdős's reversal result](https://github.com/eliottcassidy2000/math/blob/526780b429d6e33c9948ea1c155d3e1ab579a1cd/research/erdos-gilbreath-overlap-discounted-flow-obstruction.md#exact-first-order-constant-in-the-convex-hull-for-palindromic-starts) reduces it to ordinary distance for palindromic entrances. Here is a shortest-path formula for every entrance, with a strict nonpalindromic example.

Let v be the marked shared word and N the number of shared words. In the overlap graph, allow each directed edge to be traversed forward at cost 1−λ and backward at cost 1+λ, for −1≤λ≤1. Let d_λ be shortest path distance in this cost system. The coefficient of 1−q in the optimal total variation to uniform, over the discounted convex hull, is exactly
```
C(v) = (1/(2N)) max_(−1≤λ≤1) Σ_u d_λ(v,u).
```
Indeed the primal first variation is half the minimum edge ℓ¹ of z with div z=δ_v−uniform and sum z=0. Its linear programming dual before the factor 1/2 maximizes φ(v)−mean(φ) subject to |φ(tail)−φ(head)+λ|≤1. A loop at a constant word forces |λ|≤1. At fixed λ the constraints restrict φ(v)−φ(u) to be at most d_λ(v,u), and setting φ(u)=−d_λ(v,u) attains all these bounds at once by the directed triangle inequalities. This proves the formula. The sum is concave and piecewise linear. Reversing the words swaps λ and −λ and also reverses the marked word. For a palindrome, zero is optimal, recovering the undirected formula.

## A nonpalindromic entrance changes the price

With four shared bits and stride one, start at 0001. The sum of ordinary distances is 31. The oriented sum reaches 220/7 at λ=−1/7, so C(v)=55/56, strictly above the ordinary-distance prediction 31/32. The bit string is not merely synthetic: for 16 gaps, six reads and stride one, the filter uses residues 0,1,2,3 modulo eight within the window. Its first four signs starting at the odd prime 5 have bits 0001 (prime 1 mod 4 is bit zero). The lower bound on deviation applies to this real prefix, but the convex-hull minimizer need not be a prime tape or even one deterministic tape.

For a longer palindrome example, width eight and stride two give six shared bits. From 000000 the distance counts at radii 0,1,2,3 are (1,6,21,36), giving coefficient 39/32. The same width and stride from 010010 instead give 143/128. A bound that records only the number of shared bits cannot distinguish these two entrances.

## Integer replay for the strict example

For a fixed rational λ=a/b, scale costs by b before running shortest paths. Every distance is the minimum of affine simple-path costs; slopes are integers of absolute value at most N−1. Thus all breakpoints in [−1,1] have denominator at most 2(N−1). Searching these rationals exactly, including the endpoints, certifies the maximum.
```js
function tab(d,m,v,a,b){const V=1<<d,h=1<<Math.min(m,d),mask=(1<<Math.max(0,d-m))-1,dist=Array(V).fill(1e10),used=new Uint8Array(V);dist[v]=0;for(let j=0;j<V;j++){let x=-1;for(let i=0;i<V;i++)if(!used[i]&&(x<0||dist[i]<dist[x]))x=i;used[x]=1;for(let y=0;y<h;y++){let f=((x&mask)<<Math.min(m,d))|y,bk=(x>>Math.min(m,d))|(y<<Math.max(0,d-m));dist[f]=Math.min(dist[f],dist[x]+b-a);dist[bk]=Math.min(dist[bk],dist[x]+b+a);}}return dist.reduce((x,y)=>x+y,0);}
let best=[0,0,1];
for(let b=1;b<=30;b++)for(let a=-b;a<=b;a++){
  const s=tab(4,1,1,a,b);
  if(s*best[2]>best[0]*b)best=[s,a,b];
}
if(best[0]*7!==220*best[2] || tab(4,1,1,0,1)!==31)throw Error("distance");
```

## Archive trials

- [Finite Erdős 592 feature classes](https://github.com/eliottcassidy2000/math/blob/1e598c2647438b92a6627e07fc2cd445e7a17aba/01-canon/theorems/THM-470-uniform-rungs-coarsening-collapse.md): restrict actual compatible tables, not independent winning certificates at each rung.
- [Euclidean-tower residual identity](https://github.com/eliottcassidy2000/math/blob/42c9b6adb3e90631a43ad2d041c977ae26724e5f/01-canon/theorems/THM-745-exact-residual-identity-euclidean-tower.md): cancellation of signed orientation costs uses marked reversal; a non-fixed entrance must keep its orientation.
- [Chessboard scaffold](https://github.com/eliottcassidy2000/math/blob/6df5f0c1b267d97d59209f77555b5484d7a32172/05-knowledge/results/chessboard_weave_20261006.md): the same outer rings support different rider transitions; test distances using legal moves rather than ring size.
