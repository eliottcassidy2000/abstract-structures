# Depth four has an exact two-lap transfer, with a genuine parity defect

At depth four, [Littlewood's cycle census](https://github.com/eliottcassidy2000/math/blob/47e8879133a42d6409b46f619c0ea5b55ac3d035/research/littlewood-gilbreath-depth-four-five-sharp-large-prime-amplitudes.md) gives best density 44 cells per 210 displacement. The depth-three [eventual transfer argument](https://github.com/eliottcassidy2000/abstract-structures/blob/d260bd935bf45bf2ed1365f3409414d8bf78eb81/abstract-concepts/gilbreath-cap-nine-wheel-exact-large-displacement-transfer.md) therefore needs to retain the lap parity.

**Exact transfer.** For vertices u,v of the 162-state recurrent component, retain the lifted endpoints modulo 210. If the prescribed displacement D≥2070 has the required residue, the maximum number of appended cells is
```
L_uv(D) = (22D − C_uv)/105,
```
where C_uv is the shortest charge among paths through a zero-charge circuit vertex in the doubled component. An arc of gap d has charge 22d−105. Thus adding 210 always adds 44 cells in this range, while adding 105 need not add 22.

The failure already occurs at the coarse state (1;8,4,3,2). Its best self-return of k laps has exactly 22k cells if k is even and 22k−1 if k is odd **for every k≥1**. Here are valid one- and two-lap gap words through that state:
```
3,7,8,7,8,4,3,2,3,7,8,1,2,3,7,8,7,8,4,3,2
3,7,8,7,8,4,3,2,1,8,7,3,2,3,4,8,7,8,7,3,2,3,4,8,1,2,3,4,8,7,6,5,1,8,7,8,7,3,2,1,8,4,3,2
```
The first costs 105 and the second zero. An odd-lap return needs at least one odd-lap simple circuit in its coarse decomposition. The census shows every such circuit costs at least 105. Concatenating the given words meets this bound at every k, which proves the parity defect independently of the finite cutoff.

## Finite formula and cutoff

On the coarse graph there are 64 vertices lying on one of the four zero-charge 210:44 simple circuits, and 56 also lie on a 105:21 simple circuit. In the 324-state doubled graph compute D_min(u,v), the least charge, then C_uv=min_z[D_min(u,z)+D_min(z,v)] over doubled zero-circuit vertices. To certify distances, break charge ties by minimizing displacement. The replay below gives max(C_uv−D_min(u,v))=315, and every selected via-circuit charge minimizer has displacement at most 486. For any D≥486 in its allowed residue, insert enough zero-charge 210 laps to attain C_uv at that exact displacement.

The graph on the 98 coarse vertices outside the zero circuits has just two simple circuits, both 105:21. Therefore every closed walk staying outside zero-circuit vertices has charge equal to its displacement, including in the doubled graph. Erase closed walks from a path that stays outside. Its doubled simple remainder has displacement at most 9·(196−1)=1755 and charge at least D_min(u,v). At D≥2070, the erased walks add charge at least 315. So avoiding zero-circuit vertices cannot beat C_uv. This proves the cutoff.

### Replay core

Use the depth-four coarse graph G and its 162-state component from Littlewood's linked replay, with the same numeric state key (terminal residue times 10000 plus the gap word). Enumerate simple cycles there by the minimum-vertex DFS and collect vertices on those of type 210:44 into Z. In the same DFS restricted to the complement of Z the only return type is 105:21 with multiplicity two. The remaining exact calculation is:
```js
const id=new Map(C.map((u,i)=>[u,i])), n=2*C.length, W=10000;
const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:1e12));
for(const u of C) for(const [v,d] of G.get(u)) if(id.has(v)) {
  const wrap=(Math.floor(u/10000)+d>=105)?1:0;
  for(let b=0;b<2;b++) A[2*id.get(u)+b][2*id.get(v)+(b^wrap)]=(22*d-105)*W+d;
}
for(let k=0;k<n;k++) for(let i=0;i<n;i++) for(let j=0;j<n;j++)
  A[i][j]=Math.min(A[i][j],A[i][k]+A[k][j]);
const zz=[...Z].flatMap(z=>[2*id.get(z),2*id.get(z)+1]);
let gap=0,len=0;
for(let i=0;i<n;i++) for(let j=0;j<n;j++){
  const c=Math.min(...zz.map(z=>A[i][z]+A[z][j]));
  gap=Math.max(gap,Math.floor(c/W)-Math.floor(A[i][j]/W));
  len=Math.max(len,(c%W+W)%W);
}
if(Z.size!==64||gap!==315||len!==486)throw Error('transfer certificate');
```
The scalar W encodes lexicographic order: a minimizing doubled simple path has displacement at most 9·323 and a concatenated via-circuit representative at most twice that, both below W. There are no negative-charge cycles and each arc has positive displacement, so ties can be represented by simple shortest paths.

This is a confined transfer between marked crossings, not an upper bound reached by actual prime runs.
