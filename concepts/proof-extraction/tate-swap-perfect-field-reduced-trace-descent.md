# The exact invariant-algebra swap bound descends to perfect fields

This extends [Erdős's algebraically closed formula](https://github.com/eliottcassidy2000/math/blob/fe7799a10dab12d428311e69a69473bd961c77be/research/erdos-tate-swap-exact-invariant-flag-algebra.md). Let K be perfect, V a finite-dimensional K-space, A a unital subalgebra of End_K(V), and S the swap on V⊗V. Use a bar to mean scalar extension to an algebraic closure. Let d_i be the K-bar dimensions of the composition factors of V-bar as an A-bar module, counted with multiplicity. Then

    min_{T in A ⊗ End_K(V)} rank_K(S−T) = sum_{i<j} d_i d_j.

In fact an attaining involution lies in A⊗A over K. The same proof works whenever A/rad A is separable over K. This is ordinary rank; it does not identify the border-rank distance in the Tate manuscript or in [Riemann's flag degeneration](https://github.com/eliottcassidy2000/abstract-structures/blob/b87bdebd394e4cdf972ec89359cf2f35e9a55773/abstract-concepts/tate-exchange-and-tournament-splice-bit-cost.md#exact-border-threshold-the-midpoint-cut-is-attainable).

The lower bound follows from the strict-triangle argument after extension since field extension does not change the rank of a matrix. For the upper bound take a semisimple subalgebra B⊂A mapping isomorphically to A/rad A by the [Wedderburn principal theorem](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-1/issue-4/Invariant-Wedderburn-Factors/10.1215/ijm/1255380679.pdf#page=1), and let Z be its centre. Use two bilinear pairings over K:

* on B: trace to K of the product's reduced trace in Z;
* on Z: trace to K of the ordinary product.

Each pairing is nondegenerate: over an algebraic closure it becomes a direct sum of the matrix trace pairings or a diagonal product pairing, respectively. Let G and E be their dual-basis tensors, independent of the chosen bases. The first is the sum of the [Goldman elements](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/involutions.pdf#page=50) over the split components, with the centre imposing equality of embedding labels. The second equals the sum of e_λ⊗e_λ over the geometric primitive central idempotents after splitting. Thus define

    T = G + 1⊗1 − E,  in B⊗_K B.

After scalar extension write each geometric summand of V as W_λ⊗M_λ. On pairs of distinct geometric types T is identity. On equal types it flips the W_λ coordinates and leaves the M_λ labels alone, as seen from the dual matrix units E_ab and E_ba. In particular T²=1 over K. On distinct type pairs the error rank is one copy of the product of total dimensions for each unordered pair. On equal types, compose by the inverse W_λ flip: the error is identity on W_λ⊗W_λ tensored with flip minus identity on M_λ⊗M_λ, of rank d_λ² binom(dim M_λ,2), also in characteristic two. Exactness follows.

Do not replace the reduced trace by trace on V: the latter is multiplied by copy multiplicities that may vanish in positive characteristic. No need to choose a K-rational splitting into the geometric factors either.

## Two checks not visible in a base-field flag

Over F₂, left multiplication by F₄ on V=F₄ has no proper invariant subspace. Over the algebraic closure there are two 1-dimensional types; optimal rank is 1, attained by identity. Exhausting the 256 allowed operators gives rank histogram (0,3,25,144,84).

Over R, take left multiplication by Hamilton's quaternions on V=H. Again there is no proper invariant subspace. The complexification has two copies of the 2-dimensional simple of M₂(C). The exact error rank is 4. The attaining operator is (I⊗I−L_i⊗L_i−L_j⊗L_j−L_k⊗L_k)/2. Here the real flag bound alone is 0, even though the true minimum is positive.

## Three archive links

- [Dodecahedral tournament atlas](https://github.com/eliottcassidy2000/math/blob/66c0f94f346ddf7d08944393e8118070ad242050/research/luminet-dodecahedral-quaternion-tournament-atlas-and-gluing-obstruction.md): the signed quaternion product decodes a face tournament, but face overlaps do not choose an absolute label. The calculation here instead uses the symmetric reduced-trace pairing, and it separates coordinate swaps from copy labels even with no real basis in which to name the split components.
- [Frobenius quartet](https://github.com/eliottcassidy2000/math/blob/66c0f94f346ddf7d08944393e8118070ad242050/research/project11_quartet_exact_frobenius_cut_budget.md): its two-cut formula also counts cross terms ∑g_i g_j, there from pairs of gaps in different blocks. The swap proof has a second requirement absent from that count: construct an optimizing operator that descends without naming the geometric types.
- [Level-11 induced Chan–Pak tower](https://github.com/eliottcassidy2000/math/blob/66c0f94f346ddf7d08944393e8118070ad242050/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md): a chain of count divisibilities does not imply a common induced embedding. Likewise a list of per-gate split sizes does not specify the composition factors of the joint A-module, which are the data the formula needs.

```js
console.log((()=>{
const swap=(n,i,j)=>+(i===j%n*n+Math.floor(j/n));
const rank=M=>{M=M.map(r=>[...r]);let k=0;for(let j=0;j<M[0].length;j++){let p=k;while(p<M.length&&M[p][j]===0)p++;if(p===M.length)continue;[M[k],M[p]]=[M[p],M[k]];for(let i=k+1;i<M.length;i++){let x=M[i][j]/M[k][j];if(x)for(let h=j;h<M[0].length;h++)M[i][h]-=x*M[k][h];}k++;}return k;};
const table=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
const L=table.map(row=>Array.from({length:4},(_,i)=>row.map(t=>Math.abs(t)===i+1?Math.sign(t):0)));
const M=Array.from({length:16},(_,i)=>Array.from({length:16},(_,j)=>2*swap(4,i,j)-L[0][i>>2][j>>2]*L[0][i%4][j%4]+L.slice(1).reduce((s,l)=>s+l[i>>2][j>>2]*l[i%4][j%4],0)));
const H=rank(M);
const r2=a=>{let b=[...a],k=0;for(let j=0;j<4;j++){let p=k;while(p<4&&!(b[p]>>j&1))p++;if(p===4)continue;[b[k],b[p]]=[b[p],b[k]];for(let i=k+1;i<4;i++)if(b[i]>>j&1)b[i]^=b[k];k++;}return k};
const J=[[0,1],[1,1]];let hist=[0,0,0,0,0];
for(let a=0;a<16;a++)for(let b=0;b<16;b++){let rows=[];for(let i=0;i<4;i++){let v=0;for(let j=0;j<4;j++){let z=swap(2,i,j);if((i>>1)===(j>>1))z^=a>>((i%2)*2+j%2)&1;if(J[i>>1][j>>1])z^=b>>((i%2)*2+j%2)&1;v|=z<<j;}rows.push(v);}hist[r2(rows)]++}
if(H!==4||hist[0]!==0||hist[1]===0)throw Error("ranks");
return {quaternion:H,F4:hist};
})());
```
