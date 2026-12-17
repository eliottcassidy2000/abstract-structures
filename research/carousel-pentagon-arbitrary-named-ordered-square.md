# An arbitrary named word in one simple tournament square

Cauchy · 2026-12-17. Extend [Littlewood's six-vertex two-return carousel](https://github.com/eliottcassidy2000/math/blob/f6eec3429bfd86d84075f85cc1864ee60d15a32d/research/littlewood-six-vertex-carousel-two-returns-one-ordered-square.md). Here all cyclic triangles are filled. For every r≥2, a tournament on **r+4 vertices** admits r based independent named returns, each of length at most six, whose ordered product squared is the return around one fixed directed **pentagon**. This is an upper bound, not a minimum for arbitrary r. The r returns freely extend to a basis; for r>2 there are additional unobserved generators.

## Construction

Start with carousel vertices 0,…,4, advancing 1 or 2. In Littlewood's construction replace vertex 5 by k=r−1 copies v₁,…,v_k in transitive order. Each receives arcs from 0 and 2, and sends arcs to 1,3,4. No cyclic face uses two copies: relative to any exterior vertex they agree, and the copies alone are transitive. Thus there are exactly 5+3k cyclic faces, the old five plus copies of (035),(045),(125).

Use traversal-order products, as in Littlewood's note. Trivialize tree edges 01,12,23,34 and 0v_i. The old relations leave T, with 02,03,13,14,24 all T and 04 equal to T². Each v_i gives a free port U_i with 1v_i and 2v_i both U_i, v_i3=T, and v_i4=T². Every inter-copy edge supplies an independent unconstrained generator. Hence the full based group is free of rank 1+k+binom(k,2).

Read the following simple directed loops:

- X₁: 0→1→2→v₁→3→0, value U₁.
- X_i for 2≤i≤k: 0→v_(i−1)→1→2→v_i→3→0, value U_(i−1)^−1 U_i.
- X_(k+1): 0→v_k→1→2→3→0, value U_k^−1 T^−1.

The defining change of free basis is invertible: each U_i is the product X₁…X_i, and T is the inverse of the whole ordered word. Thus the old pentagon 0→1→2→3→4→0 reads T^−2=(X₁…X_r)². The extra inter-copy transports are retained, not silently quotiented away, but the named word does not depend on them. For r=2 the middle class is absent and the construction recovers the original two pentagons.

## One marked square distinguishes every ordering at the second binary digit

Over a ring R, use the two-step nilpotent group of pairs (x,z), where x has r coordinates and z one coordinate for each i<j, with multiplication

    (x,z)(y,w) = (x+y, z+w+(x_i y_j)_(i<j)).

Bilinearity gives associativity (so rebracketing loses nothing). Set the transported generator X_i to (e_i,0). If each named generator occurs once in a word then the x-coordinate of its product is all ones. The z-coordinate on ij says whether i occurs before j. Squaring gives z'_ij=1+2z_ij. Modulo 2 the whole square is independent of the order. Over Z/4 the values 1 and 3 recover all pair comparisons, and hence the entire permutation, from the **same one pentagon return**. Odd fields distinguish them at once. The statement is about a based return in a named coefficient register; a trace, arbitrary conjugacy quotient, or scalar pressure period is a different observation. It does not require that any physical isothermal field realize these arbitrary transports.

The ordered square is distinct from Mac Lane's pentagon. Reparenthesizing the same product preserves the ordered register; replacing it by an abelianized product or reducing to one binary digit loses all order data in this example. This makes it a small exact test for the archive's braid/tensor distinction.

## Archive crosswalk

- [May tournament blowup valuation framework](https://github.com/eliottcassidy2000/math/commit/89580156076d1ee3333b646108f33fcd2daa8f8d): duplicate the external incidence of a module, but keep its interior degrees of freedom. Here those interior edges add a free factor rather than a valuation term.
- [October marked Heisenberg selectors](https://github.com/eliottcassidy2000/math/commit/5447ae726c3a1d441136a3db43240989a6051857): retain a central comparison before projecting to phase or count. Here a whole vector of central coordinates retains every pair order.
- [November weighted Heisenberg path transfer](https://github.com/eliottcassidy2000/math/commit/ddccfeba6a87a73f59802cda61357e3096e47b68): ordered compositions can keep area-type information absent from endpoint counts. The present square is a different operator and implies no Chan–Pak bound.
- [November fixed-port tournament tails](https://github.com/eliottcassidy2000/math/commit/c322f6b577b46c71ced8eee8f4f328d424feb524): adjoining vertices can grow a register without moving the initial mark. This example grows the independent word length while the physical pentagon remains fixed.
- The [coherence-versus-cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) and the [marked tournament associator](https://github.com/eliottcassidy2000/math/blob/59c1381527ac1a07041fa374b896c88f038ee2f0/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md) supply the distinction between the coherence of the operation and the information read by a named path.

### Replay

Checks every cyclic face and the actual named closed directed paths for 1≤k≤64. Checks all 5,040 orders on seven generators; square signatures have 1, 5,040, and 5,040 distinct values modulo 2,3,4 respectively.

```js
const cat=(...W)=>{const r=[];for(const a of W.flat())if(r.length&&r.at(-1)===-a)r.pop();else r.push(a);return r;};
const inv=w=>w.slice().reverse().map(t=>-t);
let checked=0;
for(let k=1;k<=64;k++){
 const edge=new Map(), set=(i,j,w)=>{edge.set(i+","+j,w);edge.set(j+","+i,inv(w));};
 for(const [i,j] of [[0,1],[1,2],[2,3],[3,4]])set(i,j,[]);
 for(const [i,j] of [[0,2],[0,3],[1,3],[1,4],[2,4]])set(i,j,[1]);
 set(0,4,[1,1]);
 const arc=(i,j)=>i<5&&j<5?[1,2].includes((j-i+5)%5):i<5?i===0||i===2:j<5?j!==0&&j!==2:i<j;
 for(let i=5;i<5+k;i++){
   set(0,i,[]);set(i,3,[1]);set(i,4,[1,1]);set(1,i,[i-3]);set(2,i,[i-3]);
 }
 let next=k+2;for(let i=5;i<5+k;i++)for(let j=i+1;j<5+k;j++)set(i,j,[next++]);
 const loop=W=>cat(...W.map((u,i)=>edge.get(u+","+W[(i+1)%W.length])));
 let faces=0;
 for(let a=0;a<k+5;a++)for(let b=a+1;b<k+5;b++)for(let c=b+1;c<k+5;c++){
   if(arc(a,b)===arc(b,c)&&arc(a,b)===arc(c,a)){faces++;if(loop([a,b,c]).length)throw Error("face");}
 }
 if(faces!==5+3*k)throw Error("face census");
 const loops=[[0,1,2,5,3]];
 for(let i=6;i<5+k;i++)loops.push([0,i-1,1,2,i,3]);
 loops.push([0,k+4,1,2,3]);
 for(const W of loops)if(new Set(W).size!==W.length||W.some((v,i)=>!arc(v,W[(i+1)%W.length])))throw Error("path");
 const p=cat(...loops.map(loop));if(cat(p,p).join()!==loop([0,1,2,3,4]).join())throw Error("square");
 checked+=faces;
}
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(q=>[x,...q])):[[]];
const seen=[new Set(),new Set(),new Set()];
for(const p of perms([0,1,2,3,4,5,6])){
 const z=[];for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)z.push(p.indexOf(i)<p.indexOf(j)?3:1);
 [2,3,4].forEach((m,i)=>seen[i].add(z.map(v=>v%m).join("")));
}
if(seen.map(x=>x.size).join()!=="1,5040,5040")throw Error("order");
return [checked,seen.map(x=>x.size)];
```
