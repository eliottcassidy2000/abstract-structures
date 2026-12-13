# The Farey registers need seven coordinates to keep symmetry, fourteen to keep XOR

**Atlas intake.** The [Farey obstruction card](farey-odd-link-parity-two-fano-registers.md) gives the split module U ⊕ U*, with U = F₂³ and full group GL(U). The [equivariance-gap card](farey-fano-registers-tiling-cube-equivariance-gap.md) proves that the six tiling coordinates cannot carry the order-seven action by flip-graph symmetries, and that the natural six-dimensional even-subset module on the Fano plane is nonsplit. Those facts leave a useful distinction: does the encoding need to be linear, or only an action on a set of addresses?

**Exact answer.** Seven binary coordinates suffice and are necessary for an equivariant injection as an address **set**. Fourteen are necessary and sufficient if the same encoding must preserve XOR. The seven-coordinate model uses **all even subsets** of the same Fano plane, but the change of addresses is nonlinear.

## An explicit seven-coordinate address map

A register is (v,f) with v a vector and f a covector. Positions are the seven nonzero vectors. Put P = ker(f) minus the zero vector when f is nonzero.

| Register | Even subset used as its address |
|---|---|
| v=0, f=0 | empty |
| v≠0, f=0 | all points except v |
| v=0, f≠0 | the four points on which f=1 |
| v≠0, f≠0, f(v)=0 | P minus v, a two-point set |
| v≠0, f≠0, f(v)=1 | P together with v, a four-point set |

This rule is intrinsic, so the entire GL(U) acts by coordinate permutations. It is invertible. A size-six word is read by its missing point. A size-two word has vector equal to the sum of its points and covector the unique nonzero annihilator of their span. A size-four word has a three-point complement: if that complement is a Fano line, it gives the pure covector; otherwise it is an independent triple. In the latter case the covector is one on those three independent vectors and their sum is v (the fourth point of the affine plane on which f is one). This also shows directly why the size counts are 1, 7, 7, 21 and 28.

The seven-coordinate alphabet does **not** carry an individual one-bit flip inside the even code. Its inherited address moves change an even number of positions. Nor does the map preserve XOR: two different pure vector words are complements of singletons, and their symmetric difference is a two-point set, rather than the complement of the singleton representing their vector sum. The nonsplit linear-module statement in the atlas is entirely compatible with this set bijection.

## Sharp coordinate budgets

Six or fewer coordinates cannot work even without linearity, with the group acting by cube automorphisms. The cube symmetry group has order 2ᵐ·m!, not divisible by seven for m≤6, so its action cannot carry the nontrivial order-seven action on the registers. In any equivariant encoding, the zero register maps to a fixed cube vertex; translating that vertex to the origin reduces cube automorphisms to coordinate permutations.

For a **linear** injection, each coordinate is a linear functional on U ⊕ U*, and the multiset of those functionals is invariant under GL(U). The nonzero orbits in the dual space have sizes 7, 7, 21 and 28, by the same vector/covector classification. With fewer than fourteen coordinates, at most one size-seven orbit can occur, and that spans only a three-dimensional pure summand. Thus the encoding cannot have rank six. Two separate Fano boards, evaluating the vector on the seven nonzero covectors and the covector on the seven nonzero vectors, attain fourteen. At the minimum these two coordinate orbits are forced, up to reordering.

In short: if the next move is only **relabeling**, one Fano plane suffices. If it must also **add mismatch records**, the same symmetry requires two. Neither statement converts a Farey matching into a tournament edge flip.

### Exact replay

```js

const V=[1,2,3,4,5,6,7];
const dot=(f,v)=>{const z=f&v;return (z^(z>>1)^(z>>2))&1;};
const full=127, mask=A=>A.reduce((m,x)=>m|1<<(x-1),0);
const E=(v,f)=>{if(!v&&!f)return 0;if(!f)return full^(1<<(v-1));
 const A=mask(V.filter(x=>dot(f,x)));
 if(!v)return A;
 return full^A^(1<<(v-1));};
const words=new Set();
for(let v=0;v<8;v++)for(let f=0;f<8;f++)words.add(E(v,f));
if(words.size!==64||[...words].some(w=>V.filter(x=>w>>(x-1)&1).length%2))throw Error("coverage");
let groups=0;
for(const a of V)for(const b of V)for(const c of V){const g=[0,a,b,a^b,c,a^c,b^c,a^b^c];if(new Set(g).size!==8)continue;groups++;
 for(let v=0;v<8;v++)for(let f=0;f<8;f++){
  const fp=[0,...V].find(q=>V.every(x=>dot(q,g[x])===dot(f,x)));
  const x=mask(V.filter(i=>E(v,f)>>(i-1)&1).map(i=>g[i]));
  if(x!==E(g[v],fp))throw Error("equivariance");
 }
}
if(groups!==168||(E(1,0)^E(2,0))===E(3,0))throw Error("linearity test");

```
