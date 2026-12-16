# The spanning double star also fails in the Moore-57 marking

**Conditional support obstruction.** In the rooted balanced-mark model, no double-star component occurs. [Littlewood's cross-plane test](https://github.com/eliottcassidy2000/math/blob/b350b803a9191cf832f529cb1d1eb27888f2c182/research/littlewood-moore57-double-star-cross-gram-veto.md) eliminates the nonspanning components using [the two-leakage-plane description](https://github.com/eliottcassidy2000/abstract-structures/blob/bb05d0590b409037e742e4355131c0b4a6fb8e5c/abstract-concepts/moore57-double-star-leaf-budget-and-small-tree-veto.md). Its remaining case has k+l=55 leaves and the two centers, so the far graph has isolated centers and the global carry argument does not apply. The needed two digits can instead be obtained locally, with no connectedness assumption.

## The local carry at odd total order

Let z be the first exchange-count digit modulo two and let d_i be its incident sum modulo two. For every pair i,j with no common mixed neighbor, the direct and two-step rule gives z_ij+d_i+d_j=0, with z=0 on nonedges. The pair of opposite leaves is distance three, so d_i=d_j. Opposite pairs form the complete bipartite graph on the two leaf sets, so these d_i all share one bit τ. Now compare a leaf with its center: z_leaf=d_leaf, hence the center has d=0. The two adjacent centers then have z_center=0. The two center sums are kτ and lτ; since k+l is odd, τ=0. Thus all exchanges are even. Apply the exact same argument to the second digit z=e/2 mod 2 using the mod-four route identity (now all exchanges are even). It too vanishes. Every mixed correlation, after switching signs on the tree, is therefore one of 1/7,3/7,5/7.

## The last plane profile is impossible

Use the four cross-plane equations and the two sibling-degree equations from the linked test, now with k+l=55. The integer replay leaves only k=28,l=27, with a=t in {1,3,5}, u=−1, L=R=49−a² and cross-shore sign sum S=0. Both leakage planes have positive determinant, so are in im G. Each sibling contrast is in ker G, invariant under A because AG=GA. The clean sign array between the shores therefore has constant row and column sums; S=0 forces those sums all to be zero. In particular a row of 27 signs would have to sum to zero, impossible.

This closes the spanning case, not the existence of a Moore graph. The condition is on a connected component of the mixed support; it does not exclude a double star as an induced subgraph inside a larger component.

## Exact replay

The scan is the linked cross-plane replay with its leaf bank restricted by the local carry to odd numerators and k+l=55.
```js
function shore(n,m,sign,a,t){
 const g=49-a*a,h=49-t*t,R=new Set;
 const residue=(4*m)%7;
 if(residue>=n)return [];
 const max=residue+7*Math.floor((n-1-residue)/7);
 for(let sum=n*residue;sum<=n*max;sum+=7)if(sum%2===0){
 const avg=n*(n-1)-2*sum, rhs=n*sign*((n-m)*g-h);
 for(let H=-Math.floor(Math.sqrt(g*h));H*H<=g*h;H++)
  if((H+a*t-7)%14===0&&avg*H===rhs)R.add(H);
 }
 return [...R];
}
function scan(){
 const old=new Set,det=new Set,sel=new Set,all=new Set,W=[];
 for(let l=1;l<=27;l++)for(let k=l;k+l<=55;k++)
 for(const a of [1,3,5]) if(k+l===55)
 for(const t of [1,3,5])for(const u of [-1,1]){
 const g=49-a*a,h=49-t*t;
 if((t+(k-l)*a*u)%7!==0)continue;
 for(const L of shore(k,l,u,a,t))for(const R of shore(l,k,-u,a,t)){
   const key=k+','+l; old.add(key);
   if((k-l)*g*h-k*L*L+l*R*R===0)det.add(key);
   if(a*(k*L-l*R)!==(k-l)*g*t)continue;
   sel.add(key);
   for(let S=-k*l;S<=k*l;S+=2){
    if((k-l)*g*S!==k*l*a*(R-L)||k*L*t!==S*R+k*a*h||S*L!==l*t*R-l*a*h)continue;
    all.add(key);W.push([k,l,a,t,u,L,R,S]);
   }
 }
 }
 return {old:[...old],det:[...det],sel:[...sel],all:[...all],W};
}

const z=scan();
if(JSON.stringify(z.W)!=='[[28,27,1,1,-1,48,48,0],[28,27,3,3,-1,40,40,0],[28,27,5,5,-1,24,24,0]]')throw Error(JSON.stringify(z));

```

## A separate analytic obstruction to pendant arms

In any triangle-free mixed component of diameter at least five, both exchange digits vanish *locally*, irrespective of other components. Choose distance-five-or-more endpoints. Every vertex is far (distance at least three) from at least one, since otherwise their distance would be at most four. The far graph **inside this component** is therefore connected. At the first digit its no-common-neighbor equation forces the incident digit sums d_i constant within the component; every mixed edge has no common neighbor, so its digit is zero. Repeat with the second digit. This repetition is valid without global evenness because for endpoints inside the component all routes leaving it are clean. Thus every mixed correlation in the component has nonzero numerator modulo 7.

Now suppose a pendant arm has consecutive vertices v_0,v_1,v_2,v_3 with mixed degrees 1,2,2 at the first three. Put x_1,x_2,x_3 for the signed mixed numerators over 7 along the arm, and s=A_(v_0,v_2), u=A_(v_1,v_3), both clean signs. The named route equations for the first two consecutive pairs, reduced mod 7, give
```
x_1+s x_2=0,
x_2+s x_1+u x_3=0.
```
There are no other one-mixed terms, and no two-mixed routes, because the component is triangle-free. Substitution gives x_3=0 mod 7, impossible. In particular no path component on six or more vertices exists. The four- and five-vertex paths were already covered by the small-tree exclusion. This arm veto does not require that the component itself be a path or a tree.
