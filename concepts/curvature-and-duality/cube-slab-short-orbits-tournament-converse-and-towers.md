# The cube slab’s 3 → 5 short orbits, tournament converse, and towers

Start from the [Pollock cube partition](https://github.com/eliottcassidy2000/math/blob/4b8829c7ab907736284585acb54ac63bf0a38d65/research/nemenyi-moore-27-125-ramified-split-pollock-addresses.md). In the integer cube $[-m,m]^3$ cut with $|x+y+z|\le m$. The rest is two reflected tetrahedral corners: on the lower side set $u_i=x_i+m$, so the corner consists of $u_i\ge0$ and $\sum u_i\le2m-1$. Its count is $\binom{2m+2}{3}$. Thus $m=1,2$ give $27=19+4+4$ and $125=85+20+20$. The continuous middle region here is an octahedron (the convex hull of the six cube vertices other than the two opposite tips).

## The exact one fixed point / reflected pairs transition

Let $R(x,y,z)=(y,z,x)$ and $J(x,y,z)=(-x,-y,-z)$. They commute and generate $C_3\times C_2$. The only points fixed by $R$ are $(a,a,a)$; $J$ fixes only the origin. No nonzero point is fixed by $JR$ or $JR^2$, since cubing either map gives $J$. Thus the complete orbit census is:
* one singleton, the origin in the slab;
* $m$ reflected pairs, all on the fixed diagonal of $R$;
* $((2m+1)^3-(2m+1))/6$ free six-orbits, with no other orbit lengths.

At $m=1$ or $2$ the nonzero diagonal sites lie outside the slab. So the short sector grows **literally** from one fixed site plus one pair to one fixed site plus two pairs, both split between the two reflected corners. The free sector grows from 4 to 20 six-orbits. This derives the marked 3 → 5 register from a single action, not by equating tetrahedral and octahedral cardinalities.

The [FCC/BCC Voronoi formulas](https://github.com/eliottcassidy2000/math/blob/40e08a9baea089e9130489f0d047c499b7e96015/research/gauss-mondrian-fcc-bcc-eight-lattice-translations.md) put the same action on the solids: the rhombic dodecahedron uses $|x_i|+|x_j|\le1$, while the truncated octahedron uses $|x_i|\le1$ and $\sum|x_i|\le3/2$. Both preserve $R$ and $J$. The latter uses equal-width bands about **all four** unoriented body-diagonal planes plus the cube bounds, rather than one marked diagonal band. The ambient signed permutation group acts on those four diagonals with kernel $\{1,J\}$; the stabilizer of one is $S_3\times\langle J\rangle$. For the accompanying arithmetic contrast, [Pollock's FCC/BCC balanced cubic seams](https://github.com/eliottcassidy2000/math/blob/40e08a9baea089e9130489f0d047c499b7e96015/research/weil-pollock-fcc-bcc-balanced-cubic-seams.md) place the centered tetrahedral data in FCC and the pooled quarter-index data in the dual BCC lattice. Preserving the reflection need not preserve that lattice distinction.

## Exact tournament dictionary and the missing axis rotation

Put a cyclic orientation on the odd length diagonal address set $\mathbb Z/(2m+1)$: $a\to b$ when $b-a$ is one of $1,\ldots,m$. Then $J:a\mapsto-a$ reverses every arc. It is a converse, not an ordinary automorphism. With any fixed converse of type $1,2^m$, the $m$ swapped-pair edges have free orientations, and every other unordered edge belongs to a size-two orbit whose orientations determine one another. This gives $2^{m(m+1)}$ compatible labelled tournaments: 4 at 3 and **64 at 5**.

The centralizer of the fixed converse at 5 is the order-eight signed permutation group of the two pairs. It acts freely on the 64 orientations. Indeed a nontrivial automorphism group of even order would contain an involution transposing two vertices, impossible because it would reverse their connecting arc. Therefore this gives eight marked isomorphism classes. They are also eight distinct **unmarked** self-converse classes: in the group of automorphisms and anti-automorphisms of a self-converse tournament, all involutions are in the nontrivial coset and conjugate by Sylow, with the conjugator selectable in the ordinary subgroup by multiplying it by one of the involutions if needed. An anti-involution cannot fix two vertices, so the prescribed type covers every self-converse tournament on five vertices.

Exhaustive replay of the 64 orientations gives five classes with ordinary automorphism group $1$, two with $C_3$, and one with $C_5$. Their ordinary group towers reach $1$ at rungs 0, 2, 3 respectively: $C_3\to C_2\to1$ and $C_5\to C_4\to C_2\to1$. Yet recording the converse as a distinguished permutation makes every ordinary stabilizer trivial at rung zero, by the same order-eight argument. This is an exact example of a mark changing the first complete rung. In particular no faithful order-three coordinate cycling can commute with the reflection on the five marked sites: its centralizer is a 2-group. The cube's coordinate cycling fixes the whole short sector and is seen only in the free six-orbits. Thus the short register preserves the reflection but cannot carry the full geometric action or determine the unmarked tower.

The numerical 64 here comes from six unordered-edge orbit choices. It is **not** identified with the [archived 64 self-converse round classes at 13](https://github.com/eliottcassidy2000/math/blob/40e08a9baea089e9130489f0d047c499b7e96015/07-reflections/lrc-worry-framework-on-the-64-self-converse-classes-s570.md), nor with the 64 tournament metagraph tilings absent a transport proof. Similarly the [solid/tiling recursion atlas](https://github.com/eliottcassidy2000/math/blob/40e08a9baea089e9130489f0d047c499b7e96015/04-computation/lrc14_tiling_solid_recursion_codex.py) separates planar duality from spherical incidence; this result only identifies a shared marked permutation pattern.

### Reproduce the small census

The output rows report the marked representative, the ordinary representative, the ordinary automorphism order, the number of converse involutions, the sorted score sequence, and the marked stabilizer order.
```js
function run(n){const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);const permutations=(a)=>a.length?a.flatMap((v,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];const P=permutations(Array.from({length:n},(_,i)=>i));const masks=(1<<E.length)-1;function act(x,p){let m=0;for(let e=0;e<E.length;e++){let [u,v]=E[e],a=p[u],b=p[v],j=E.findIndex(([z,w])=>z===Math.min(a,b)&&w===Math.max(a,b));if((x>>e&1)^(a>b?1:0))m|=1<<j;}return m}
const tau=n===5?[0,2,1,4,3]:[0,2,1];const C=P.filter(p=>p.every((j,i)=>tau[j]===p[tau[i]]));let seen=new Set(), aggregates={},arr=[];
for(let x=0;x<=masks;x++)if(act(x,tau)===(x^masks)){let y=Math.min(...C.map(p=>act(x,p)));if(seen.has(y))continue;seen.add(y);let aut=P.filter(p=>act(x,p)===x),rev=P.filter(p=>act(x,p)===(x^masks));let a=Math.min(...P.map(p=>act(x,p)));let t=8/C.filter(p=>act(x,p)===x).length;let score=Array(n).fill(0);E.forEach(([u,v],e)=>score[x>>e&1?u:v]++);arr.push([y,a,aut.length,rev.filter(p=>p.every((j,i)=>p[j]===i)).length,score.sort().join(""),C.filter(p=>act(x,p)===x).length]);aggregates[aut.length]=(aggregates[aut.length]??0)+1;}
return {arr,aggregates};}
console.log(run(3),run(5));
```
