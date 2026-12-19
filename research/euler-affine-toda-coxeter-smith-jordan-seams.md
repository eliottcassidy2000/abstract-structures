# Affine Toda stars: local torsion splits a Coxeter clock, but only at its own prime

Continue [the three-arm and E8 Coxeter seam](https://github.com/eliottcassidy2000/math/blob/fcfb3abe6798d75e061c01ddf9f88e1b94e99555/research/qft-toda-star-marked-integral-and-coxeter-seams.md). The E8 finite clock stays cyclic through ramification. For the three affine stars, a second effect appears: not just repeated eigenvalues but a genuinely new eigendirection at the prime in the static torsion.

With C the bipartite Coxeter operator, the following lists the sizes of Jordan blocks at eigenvalue 1 over F_p. Other eigenvalues are not included.

| Arm parameters | p=2 | p=3 | p=5 | other primes |
|---|---|---|---|---|
| (2,3,6) | 3 | 4 | 6 | 2 |
| (2,4,4) | 5+1 | 4 | 2 | 2 |
| (3,3,3) | 3 | 4+2 | 2 | 2 |

Here is a short general proof of the relation to the *static* seam. Let N be the black-by-white adjacency block and G=[[2I,−N],[−Nᵗ,2I]]. With the same vertex order as the source note,
```
C−I = − [[I,N],[0,I]] G.
```
Therefore the Smith profile, over the integers, is exactly that of G. In particular the geometric multiplicity of 1 is one at all primes except 2 in (2,4,4) and 3 in (3,3,3), where it becomes two. When it is one, the single block's length is the algebraic multiplicity of 1. The star characteristic formula factors respectively as
```
 (z²−1)(z³−1)(z⁵−1)/(z−1),
 (z²−1)(z³−1)(z⁴−1)/(z−1),
 (z²−1)(z³−1)²/(z−1).
```
The multiplicities are immediate in characteristic p. Only the splits of the two length-six primary spaces remain. Exact kernels of (C−I)^j are 2,3,4,5,6 for (2,4,4) at 2, and 2,4,5,6 for (3,3,3) at 3. The following checks all named cases with arithmetic in the small prime fields.

```js
function replay(ps,p){
  const adj=[[]], color=[0];
  for(const d of ps){
    let j=0;
    for(let a=1;a<d;a++){
      const i=adj.length;adj.push([j]);adj[j].push(i);color.push(a%2);j=i;
    }
  }
  const n=adj.length, mod=x=>(x%p+p)%p;
  function D(v){
    let w=v.slice();
    for(const z of [1,0]) for(let i=0;i<n;i++) if(color[i]===z)
      w[i]=mod(-w[i]+adj[i].reduce((s,j)=>s+w[j],0));
    return w.map((x,i)=>mod(x-v[i]));
  }
  function rank(X){
    X=X.map(a=>a.slice()); let r=0;
    for(let j=0;j<n;j++){
      let i=r;while(i<n&&X[i][j]===0)i++;
      if(i===n)continue;
      [X[i],X[r]]=[X[r],X[i]];
      for(i=r+1;i<n;i++){
        const a=X[i][j],b=X[r][j];
        for(let k=j;k<n;k++)X[i][k]=mod(b*X[i][k]-a*X[r][k]);
      }
      r++;
    }
    return r;
  }
  let X=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
  return Array.from({length:n},()=>{X=X.map(D);return n-rank(X);});
}
if(replay([2,4,4],2).join()!=="2,3,4,5,6,6,6,6")throw Error("E7 split");
if(replay([3,3,3],3).join()!=="2,4,5,6,6,6,6")throw Error("E6 split");
```

The marked Fibonacci and tournament-seam parallel is exact at the level of modules: a characteristic polynomial sees the six merged slots, Smith sees an extra independent slot, and higher kernels tell how the slots divide. Even knowing both the characteristic polynomial and the static Smith profile does not decide 5+1 versus 4+2 without a higher read. This is finite Coxeter data, not a claim on a continuum charge.
