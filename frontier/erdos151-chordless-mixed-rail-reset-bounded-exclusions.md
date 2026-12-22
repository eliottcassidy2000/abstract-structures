# Mixed physical rail resets for Erdős #151

Scope: an extension lemma for legal NAE edge colorings of K4-free graphs, not a resolution of #151. Use the full repeating receiver chart in [the prior all-unique-cycle reduction](https://github.com/eliottcassidy2000/math/commit/15a39a1507c87563f0333e1c02c48a09ff48cdb1). Consider a chordless physical cycle of centers and fix a legal exterior coloring. Known repeating centers have predecessor p and successor 4 and residual link rows (192,144,224,224,98,28,29,15), where the p-neighbors are {0,1,5}. A defect is any other center for which the next edge has three exterior pages. All rail page lists are named and matched, up to their actual permutation.

**Mixed cycle theorem.** If there is at least one repeating center between each pair of cyclically successive defects, the exterior coloring extends whenever each defect can legally color its exterior spokes with either word of some complementary outgoing pair. In a gap with at least two repeat centers, the preceding defect can instead have any three permissible outgoing words. The same proof works for a single defect with the gap going around the cycle. An exterior link that is bipartite always supplies a complementary pair by its two complementary proper spoke colorings. If no repeat center occurs, the theorem makes no claim.

## Exact transfer, not mere availability
A triangle with one center and frozen exterior edge forbids agreement of both its spokes with that frozen color. For a rail with outgoing and incoming actual spoke words x,y on the same three exterior sites, its color exists iff they do not have both a common zero and a common one. Equivalently x is comparable under inclusion with the complement of y: if x is contained in the complement of y there is no shared one, and if it contains that complement there is no shared zero.

For the backwards transfer let the state w be the complement of the previous center's physical outgoing word. Then compare w directly to this center's incoming actual bits, and output the complement of the Q-word. Both constants are good terminal states. The exact fixed point below incorporates all six physical permutations at every interface. Each predecessor set omits no complementary pair. For two or more repeat centers the omitted set has size at most two. At each defect choose an outgoing word admitted by its next repeat run. The preceding run can finish on a constant, so it imposes no condition on the defect's incoming word. This glues all segments at once. A chordless cycle containing a repeat center cannot be a triangle (its rails are nonadjacent in the full link). No other all-center triangle remains. Thus all triangles extend, not only projected ones.

## Exact replay

The length-one acceptance masks are 171, 213, 255. From length two onward the exact fixed family is 175, 191, 223, 239, 245, 247, 251, 253, 255; the only two-word omissions are {1,3} and {4,6}. No omission in either family contains a complementary pair. The closure is uniform in the exterior edge colors and permutations, so no assumption of independent physical charts is needed.
```js
const a=[192,144,224,224,98,28,29,15], V=[0,1,2,3,5,6,7];
const P=[0,1,5], Q=[1,5,6], E=[];
for(const i of V)for(const j of V)if(i<j && (a[i]>>j&1))E.push([i,j]);
const word=(x,S)=>S.reduce((z,i,j)=>z+((x>>i&1)<<j),0);
const cmp=(x,y)=>(x&y)===x || (x&y)===y;
const T=[];
for(let c=0;c<1<<E.length;c++){
  const B=Array(8).fill(0);
  for(let s=0;s<256;s++){
    if(s&16)continue;
    if(E.some(([i,j],k)=>(s>>i&1)===(s>>j&1) && (s>>i&1)===(c>>k&1)))continue;
    for(let w=0;w<8;w++)if(cmp(w,word(s,P)))B[w]|=1<<(7^word(s,Q));
  }
  T.push(B);
}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const pm=(m,p)=>Array.from({length:8},(_,x)=>x).reduce((z,x)=>z+((m>>x&1)<<word(x,p)),0);
const pre=(B,m)=>B.reduce((z,b,i)=>z+((b&m)?1<<i:0),0);
const step=S=>[...new Set(S.flatMap(m=>perms.flatMap(p=>T.map(B=>pre(B,pm(m,p))))))].sort((x,y)=>x-y);
let S=[129];
for(let n=1;n<=4;n++){S=step(S);console.log(n,S);}
```

Mechanism comparisons: [the centered Golay cost](https://github.com/eliottcassidy2000/math/commit/518af4cbf29eaf2064a507aab1476e2b3bfbb07a) proves an unbounded claim by closure of an exact finite table; [the primitive hexagon census](https://github.com/eliottcassidy2000/math/commit/169bf04c236bbc9ef203acdff19aba50e11039c4) cannot discard the marked parity shore before computing integral feasibility; [the toothpick Hamilton gradient](https://github.com/eliottcassidy2000/math/commit/85d1d3c9d759dd8044c7e1584ff7252b8d88a094) shows how a scalar observation can forget complementary phases. The next obstruction is adjacent defects or chords with additional physical constraints.
